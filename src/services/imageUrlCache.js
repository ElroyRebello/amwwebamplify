import { getUrl } from 'aws-amplify/storage';

/**
 * Production-level Image URL Cache Service
 * Handles S3 URL generation, caching, and automatic refresh to prevent expired URLs
 */
export class ImageUrlCache {
  constructor() {
    this.cache = new Map();
    this.pendingRequests = new Map();
    // URLs expire in 15 minutes by default, we refresh at 12 minutes to be safe
    this.URL_TTL = 12 * 60 * 1000; // 12 minutes
    this.CLEANUP_INTERVAL = 5 * 60 * 1000; // Clean expired entries every 5 minutes

    this.startCleanupInterval();
  }

  /**
   * Get a cached or fresh image URL for a given S3 key
   * @param {string} s3Key - The S3 key/path
   * @param {boolean} forceRefresh - Force refresh even if cached
   * @returns {Promise<string|null>} - The image URL or null if failed
   */
  async getImageUrl(s3Key, forceRefresh = false) {
    console.log('[ImageCache] Getting URL for key:', s3Key);

    if (!s3Key) {
      console.log('[ImageCache] No S3 key provided');
      return null;
    }

    // Check if we already have a pending request for this key
    if (this.pendingRequests.has(s3Key)) {
      console.log('[ImageCache] Waiting for pending request');
      return await this.pendingRequests.get(s3Key);
    }

    const cached = this.cache.get(s3Key);
    const now = Date.now();

    // Return cached URL if it exists and hasn't expired (unless force refresh)
    if (!forceRefresh && cached && cached.expiresAt > now) {
      console.log('[ImageCache] Returning cached URL:', cached.url);
      return cached.url;
    }

    console.log('[ImageCache] Generating fresh URL for:', s3Key);
    // Generate fresh URL
    const urlPromise = this.generateFreshUrl(s3Key);
    this.pendingRequests.set(s3Key, urlPromise);

    try {
      const url = await urlPromise;
      console.log('[ImageCache] Generated fresh URL:', url);

      // Cache the URL with expiration
      this.cache.set(s3Key, {
        url,
        expiresAt: now + this.URL_TTL,
        createdAt: now
      });

      return url;
    } catch (error) {
      console.error(`[ImageCache] Failed to generate URL for S3 key: ${s3Key}`, error);
      return cached?.url || null; // Fallback to expired URL if available
    } finally {
      this.pendingRequests.delete(s3Key);
    }
  }

  /**
   * Generate a fresh URL from S3
   * @param {string} s3Key
   * @returns {Promise<string>}
   */
  async generateFreshUrl(s3Key) {
    try {
      console.log('[ImageCache] Generating URL for S3 key:', s3Key);

      // Ensure the key has the public/ prefix for Amplify Storage
      // Keys should already have public/ prefix from imageService
      const keyToUse = s3Key.startsWith('public/') ? s3Key : `public/${s3Key}`;
      console.log('[ImageCache] Using S3 key:', keyToUse);

      const result = await getUrl({
        path: keyToUse,
        options: {
          expiresIn: 3600 // 1 hour expiration
        }
      });
      console.log('[ImageCache] Successfully generated URL:', result.url.toString());
      return result.url.toString();
    } catch (error) {
      console.error(`[ImageCache] Error generating URL for key ${s3Key}:`, error);
      console.error('[ImageCache] Error details:', {
        message: error.message,
        code: error.code,
        statusCode: error.statusCode,
        name: error.name,
        stack: error.stack
      });
      throw error;
    }
  }

  /**
   * Preload multiple image URLs
   * @param {string[]} s3Keys - Array of S3 keys to preload
   * @returns {Promise<{[key: string]: string}>} - Object mapping keys to URLs
   */
  async preloadUrls(s3Keys) {
    if (!Array.isArray(s3Keys) || s3Keys.length === 0) return {};

    const promises = s3Keys
      .filter(key => key) // Filter out null/undefined keys
      .map(async (key) => {
        try {
          const url = await this.getImageUrl(key);
          return { key, url };
        } catch (error) {
          console.error(`Failed to preload URL for key: ${key}`, error);
          return { key, url: null };
        }
      });

    const results = await Promise.all(promises);

    return results.reduce((acc, { key, url }) => {
      if (url) acc[key] = url;
      return acc;
    }, {});
  }

  /**
   * Refresh URLs that are about to expire
   * @param {string[]} s3Keys - Keys to check and refresh
   */
  async refreshExpiringSoon(s3Keys) {
    const now = Date.now();
    const soonToExpire = s3Keys.filter(key => {
      const cached = this.cache.get(key);
      return cached && (cached.expiresAt - now) < (3 * 60 * 1000); // Refresh if expiring in 3 minutes
    });

    if (soonToExpire.length > 0) {
      console.log(`Refreshing ${soonToExpire.length} URLs that are expiring soon`);
      await this.preloadUrls(soonToExpire);
    }
  }

  /**
   * Extract S3 key from various URL formats
   * @param {string} urlOrKey - Could be a full S3 URL or just the key
   * @returns {string|null} - The S3 key or null
   */
  extractS3Key(urlOrKey) {
    console.log('[ImageCache] Extracting S3 key from:', urlOrKey);

    if (!urlOrKey) {
      console.log('[ImageCache] No URL or key provided');
      return null;
    }

    // If it's already a key (doesn't start with http), return as is
    if (!urlOrKey.startsWith('http')) {
      console.log('[ImageCache] Already a key, returning:', urlOrKey);
      return urlOrKey;
    }

    // Extract key from S3 URL
    try {
      const url = new URL(urlOrKey);
      const pathname = url.pathname;

      // Remove leading slash
      const key = pathname.startsWith('/') ? pathname.substring(1) : pathname;
      console.log('[ImageCache] Extracted key from URL:', key);
      return key;
    } catch (error) {
      console.error('[ImageCache] Failed to extract S3 key from URL:', urlOrKey, error);
      return null;
    }
  }

  /**
   * Clear cache for specific keys
   * @param {string[]} s3Keys
   */
  clearCache(s3Keys = []) {
    if (s3Keys.length === 0) {
      this.cache.clear();
    } else {
      s3Keys.forEach(key => this.cache.delete(key));
    }
  }

  /**
   * Get cache statistics
   * @returns {Object}
   */
  getStats() {
    const now = Date.now();
    let expired = 0;
    let valid = 0;

    this.cache.forEach(entry => {
      if (entry.expiresAt <= now) {
        expired++;
      } else {
        valid++;
      }
    });

    return {
      total: this.cache.size,
      valid,
      expired,
      pendingRequests: this.pendingRequests.size
    };
  }

  /**
   * Start automatic cleanup of expired entries
   */
  startCleanupInterval() {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }

    this.cleanupInterval = setInterval(() => {
      this.cleanup();
    }, this.CLEANUP_INTERVAL);
  }

  /**
   * Clean up expired cache entries
   */
  cleanup() {
    const now = Date.now();
    let cleanedCount = 0;

    for (const [key, entry] of this.cache.entries()) {
      if (entry.expiresAt <= now) {
        this.cache.delete(key);
        cleanedCount++;
      }
    }

    if (cleanedCount > 0) {
      console.log(`Cleaned up ${cleanedCount} expired image URL cache entries`);
    }
  }

  /**
   * Cleanup when service is destroyed
   */
  destroy() {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
    this.cache.clear();
    this.pendingRequests.clear();
  }
}

// Create a singleton instance
const imageUrlCache = new ImageUrlCache();

export default imageUrlCache;