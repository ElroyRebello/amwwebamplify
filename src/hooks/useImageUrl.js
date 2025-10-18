import { useState, useEffect, useRef } from 'react';
import imageUrlCache from '../services/imageUrlCache';

/**
 * React hook for managing image URLs with automatic caching and refresh
 * @param {string} s3KeyOrUrl - S3 key or existing URL
 * @param {Object} options - Configuration options
 * @returns {Object} - {url, loading, error, refresh}
 */
export function useImageUrl(s3KeyOrUrl, options = {}) {
  const {
    fallbackUrl = null,
    autoRefresh = true,
    preload = false
  } = options;

  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);
  const s3Key = imageUrlCache.extractS3Key(s3KeyOrUrl);

  const loadUrl = async (forceRefresh = false) => {
    console.log('[useImageUrl] Loading URL for:', {
      s3KeyOrUrl,
      s3Key,
      fallbackUrl,
      forceRefresh
    });

    if (!s3Key) {
      console.log('[useImageUrl] No S3 key, using fallback');
      setUrl(fallbackUrl);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const imageUrl = await imageUrlCache.getImageUrl(s3Key, forceRefresh);
      console.log('[useImageUrl] Generated URL:', imageUrl);

      if (mountedRef.current) {
        setUrl(imageUrl || fallbackUrl);
        setLoading(false);
      }
    } catch (err) {
      console.error('[useImageUrl] Error loading URL:', err);
      if (mountedRef.current) {
        setError(err);
        setUrl(fallbackUrl);
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    mountedRef.current = true;

    if (preload || s3Key) {
      loadUrl();
    }

    return () => {
      mountedRef.current = false;
    };
  }, [s3Key, preload]);

  // Auto-refresh mechanism
  useEffect(() => {
    if (!autoRefresh || !s3Key) return;

    const interval = setInterval(() => {
      if (mountedRef.current) {
        imageUrlCache.refreshExpiringSoon([s3Key]);
      }
    }, 2 * 60 * 1000); // Check every 2 minutes

    return () => clearInterval(interval);
  }, [s3Key, autoRefresh]);

  const refresh = () => loadUrl(true);

  return {
    url,
    loading,
    error,
    refresh
  };
}

/**
 * Hook for batch loading multiple image URLs
 * @param {string[]} s3KeysOrUrls - Array of S3 keys or URLs
 * @param {Object} options - Configuration options
 * @returns {Object} - {urls, loading, errors, refresh}
 */
export function useImageUrls(s3KeysOrUrls = [], options = {}) {
  const {
    fallbackUrl = null,
    autoRefresh = true
  } = options;

  const [urls, setUrls] = useState({});
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const mountedRef = useRef(true);

  const s3Keys = s3KeysOrUrls
    .map(keyOrUrl => imageUrlCache.extractS3Key(keyOrUrl))
    .filter(Boolean);

  const loadUrls = async (forceRefresh = false) => {
    if (s3Keys.length === 0) {
      setUrls({});
      setLoading(false);
      setErrors({});
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const urlMap = {};
      const errorMap = {};

      // Load URLs in parallel
      await Promise.all(
        s3Keys.map(async (key) => {
          try {
            const url = await imageUrlCache.getImageUrl(key, forceRefresh);
            urlMap[key] = url || fallbackUrl;
          } catch (error) {
            errorMap[key] = error;
            urlMap[key] = fallbackUrl;
          }
        })
      );

      if (mountedRef.current) {
        setUrls(urlMap);
        setErrors(errorMap);
        setLoading(false);
      }
    } catch (err) {
      if (mountedRef.current) {
        setErrors({ general: err });
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    mountedRef.current = true;

    if (s3Keys.length > 0) {
      loadUrls();
    }

    return () => {
      mountedRef.current = false;
    };
  }, [JSON.stringify(s3Keys)]); // Use JSON.stringify for array comparison

  // Auto-refresh mechanism
  useEffect(() => {
    if (!autoRefresh || s3Keys.length === 0) return;

    const interval = setInterval(() => {
      if (mountedRef.current) {
        imageUrlCache.refreshExpiringSoon(s3Keys);
      }
    }, 2 * 60 * 1000); // Check every 2 minutes

    return () => clearInterval(interval);
  }, [JSON.stringify(s3Keys), autoRefresh]);

  const refresh = () => loadUrls(true);

  return {
    urls,
    loading,
    errors,
    refresh
  };
}

/**
 * Hook for preloading image URLs without displaying them
 * Useful for preloading images that will be shown later
 * @param {string[]} s3KeysOrUrls - Array of S3 keys or URLs to preload
 */
export function usePreloadImages(s3KeysOrUrls = []) {
  const [preloaded, setPreloaded] = useState(false);
  const mountedRef = useRef(true);

  const s3Keys = s3KeysOrUrls
    .map(keyOrUrl => imageUrlCache.extractS3Key(keyOrUrl))
    .filter(Boolean);

  useEffect(() => {
    mountedRef.current = true;

    if (s3Keys.length === 0) {
      setPreloaded(true);
      return;
    }

    const preload = async () => {
      try {
        await imageUrlCache.preloadUrls(s3Keys);
        if (mountedRef.current) {
          setPreloaded(true);
        }
      } catch (error) {
        console.error('Failed to preload images:', error);
        if (mountedRef.current) {
          setPreloaded(true); // Mark as done even if failed
        }
      }
    };

    preload();

    return () => {
      mountedRef.current = false;
    };
  }, [JSON.stringify(s3Keys)]);

  return preloaded;
}