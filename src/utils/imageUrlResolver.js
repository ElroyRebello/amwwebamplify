import { getUrl } from 'aws-amplify/storage';
import imageUrlCache from '../services/imageUrlCache';

/**
 * Smart Image URL Resolver
 *
 * This utility resolves various image URL formats:
 * 1. S3 keys (e.g., "stories/123-abc.jpg")
 * 2. Full S3 URLs (e.g., "https://s3.amazonaws.com/...")
 * 3. CloudFront URLs
 * 4. Null/undefined values
 *
 * It handles the complexity of different URL formats stored in the database
 * and ensures we always get a valid, working URL
 */

export class ImageUrlResolver {
  /**
   * Check if a value is an S3 key (not a full URL)
   * @param {string} value - The value to check
   * @returns {boolean}
   */
  static isS3Key(value) {
    if (!value) return false;

    // If it starts with http:// or https://, it's a URL
    if (value.startsWith('http://') || value.startsWith('https://')) {
      return false;
    }

    // Check for common S3 key patterns
    const s3KeyPatterns = [
      /^stories\//,
      /^chapters\//,
      /^moments\//,
      /^users\//,
      /^public\//,
      /^protected\//,
      /^private\//
    ];

    return s3KeyPatterns.some(pattern => pattern.test(value));
  }

  /**
   * Check if a URL is expired or will expire soon
   * @param {string} url - The URL to check
   * @returns {boolean}
   */
  static isUrlExpired(url) {
    if (!url || !url.includes('X-Amz-Expires')) {
      return false; // Not a signed URL
    }

    try {
      const urlObj = new URL(url);
      const expiresParam = urlObj.searchParams.get('X-Amz-Expires');
      const dateParam = urlObj.searchParams.get('X-Amz-Date');

      if (!expiresParam || !dateParam) {
        return false;
      }

      // Parse the date (format: YYYYMMDDTHHMMSSZ)
      const year = parseInt(dateParam.substr(0, 4));
      const month = parseInt(dateParam.substr(4, 2)) - 1;
      const day = parseInt(dateParam.substr(6, 2));
      const hour = parseInt(dateParam.substr(9, 2));
      const minute = parseInt(dateParam.substr(11, 2));
      const second = parseInt(dateParam.substr(13, 2));

      const signedDate = new Date(Date.UTC(year, month, day, hour, minute, second));
      const expiresIn = parseInt(expiresParam) * 1000; // Convert to milliseconds
      const expiresAt = signedDate.getTime() + expiresIn;

      // Consider it expired if less than 1 minute remaining
      return Date.now() > (expiresAt - 60000);
    } catch (error) {
      console.error('Error checking URL expiration:', error);
      return true; // Assume expired on error
    }
  }

  /**
   * Resolve an image URL from various formats
   * @param {string} imageValue - The image URL or S3 key
   * @param {Object} options - Options
   * @returns {Promise<string|null>} - The resolved URL
   */
  static async resolve(imageValue, options = {}) {
    const {
      fallbackUrl = null,
      forceRefresh = false
    } = options;

    console.log('[ImageUrlResolver] Resolving:', {
      imageValue,
      type: typeof imageValue,
      isS3Key: this.isS3Key(imageValue),
      options
    });

    // Handle null/undefined
    if (!imageValue) {
      if (process.env.NODE_ENV === 'development') {
        console.log('[ImageUrlResolver] No value provided, using fallback');
      }
      return fallbackUrl;
    }

    // If it's an S3 key, generate URL
    if (this.isS3Key(imageValue)) {
      console.log('[ImageUrlResolver] Detected S3 key, generating URL for:', imageValue);
      try {
        const url = await imageUrlCache.getImageUrl(imageValue, forceRefresh);
        console.log('[ImageUrlResolver] Generated URL from S3 key:', url);
        return url || fallbackUrl;
      } catch (error) {
        console.error('[ImageUrlResolver] Failed to generate URL from S3 key:', error);
        return fallbackUrl;
      }
    }

    // If it's a URL, check if it's expired
    if (imageValue.startsWith('http')) {
      console.log('[ImageUrlResolver] Detected URL, checking expiration for:', imageValue);

      if (this.isUrlExpired(imageValue)) {
        console.log('[ImageUrlResolver] URL is expired, attempting to refresh');

        // Try to extract S3 key from the URL and regenerate
        const s3Key = imageUrlCache.extractS3Key(imageValue);
        if (s3Key) {
          try {
            const newUrl = await imageUrlCache.getImageUrl(s3Key, true);
            if (process.env.NODE_ENV === 'development') {
              console.log('[ImageUrlResolver] Refreshed expired URL:', newUrl);
            }
            return newUrl || fallbackUrl;
          } catch (error) {
            console.error('[ImageUrlResolver] Failed to refresh expired URL:', error);
            return fallbackUrl;
          }
        }
      }

      if (process.env.NODE_ENV === 'development') {
        console.log('[ImageUrlResolver] URL is valid, returning as-is');
      }
      return imageValue;
    }

    // Unknown format, return as-is
    if (process.env.NODE_ENV === 'development') {
      console.warn('[ImageUrlResolver] Unknown format, returning as-is:', imageValue);
    }
    return imageValue || fallbackUrl;
  }

  /**
   * Batch resolve multiple image URLs
   * @param {string[]} imageValues - Array of image URLs or S3 keys
   * @param {Object} options - Options
   * @returns {Promise<{[key: string]: string}>} - Map of original values to resolved URLs
   */
  static async resolveBatch(imageValues, options = {}) {
    const { fallbackUrl = null } = options;

    if (!Array.isArray(imageValues) || imageValues.length === 0) {
      return {};
    }

    console.log('[ImageUrlResolver] Batch resolving', imageValues.length, 'images');

    const results = {};
    const promises = imageValues.map(async (value) => {
      const resolved = await this.resolve(value, options);
      results[value] = resolved;
    });

    await Promise.all(promises);

    console.log('[ImageUrlResolver] Batch resolve complete:', results);
    return results;
  }
}

export default ImageUrlResolver;