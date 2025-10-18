import { useState, useEffect, useRef } from 'react';
import ImageUrlResolver from '../utils/imageUrlResolver';

/**
 * React hook that resolves and manages image URLs
 * Handles S3 keys, expired URLs, and various URL formats
 *
 * @param {string} imageValue - S3 key, URL, or null
 * @param {Object} options - Configuration options
 * @returns {Object} - {url, loading, error, refresh}
 */
export function useResolvedImageUrl(imageValue, options = {}) {
  const {
    fallbackUrl = 'https://via.placeholder.com/300x160/280A32/ffffff?text=Image',
    autoResolve = true
  } = options;

  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);
  const currentValue = useRef(imageValue);

  const resolveUrl = async (forceRefresh = false) => {
    console.log('[useResolvedImageUrl] Resolving:', {
      imageValue,
      forceRefresh,
      fallbackUrl
    });

    setLoading(true);
    setError(null);

    try {
      const resolvedUrl = await ImageUrlResolver.resolve(imageValue, {
        fallbackUrl,
        forceRefresh
      });

      console.log('[useResolvedImageUrl] Resolved to:', resolvedUrl);

      if (mountedRef.current) {
        setUrl(resolvedUrl);
        setLoading(false);
      }
    } catch (err) {
      console.error('[useResolvedImageUrl] Error resolving URL:', err);
      if (mountedRef.current) {
        setError(err);
        setUrl(fallbackUrl);
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    currentValue.current = imageValue;

    if (autoResolve) {
      resolveUrl();
    }

    return () => {
      mountedRef.current = false;
    };
  }, [imageValue, autoResolve]);

  // Check for URL expiration periodically
  useEffect(() => {
    if (!url || !url.includes('X-Amz-Expires')) {
      return; // Not a signed URL
    }

    const checkExpiration = () => {
      if (mountedRef.current && ImageUrlResolver.isUrlExpired(url)) {
        console.log('[useResolvedImageUrl] URL expired, refreshing');
        resolveUrl(true);
      }
    };

    // Check every minute
    const interval = setInterval(checkExpiration, 60000);

    return () => clearInterval(interval);
  }, [url]);

  const refresh = () => resolveUrl(true);

  return {
    url,
    loading,
    error,
    refresh
  };
}

export default useResolvedImageUrl;