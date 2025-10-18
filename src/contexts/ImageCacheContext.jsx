import React, { createContext, useContext, useEffect, useState } from 'react';
import imageUrlCache from '../services/imageUrlCache';

const ImageCacheContext = createContext({
  cache: null,
  stats: { total: 0, valid: 0, expired: 0, pendingRequests: 0 },
  clearCache: () => {},
  refreshStats: () => {}
});

export const useImageCache = () => {
  const context = useContext(ImageCacheContext);
  if (!context) {
    throw new Error('useImageCache must be used within an ImageCacheProvider');
  }
  return context;
};

export const ImageCacheProvider = ({ children }) => {
  const [stats, setStats] = useState({ total: 0, valid: 0, expired: 0, pendingRequests: 0 });

  const refreshStats = () => {
    setStats(imageUrlCache.getStats());
  };

  const clearCache = (keys = []) => {
    imageUrlCache.clearCache(keys);
    refreshStats();
  };

  useEffect(() => {
    // Refresh stats periodically
    const interval = setInterval(refreshStats, 30000); // Every 30 seconds

    // Initial stats load
    refreshStats();

    return () => {
      clearInterval(interval);
    };
  }, []);

  // Log cache stats in development
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('Image Cache Stats:', stats);
    }
  }, [stats]);

  const value = {
    cache: imageUrlCache,
    stats,
    clearCache,
    refreshStats
  };

  return (
    <ImageCacheContext.Provider value={value}>
      {children}
    </ImageCacheContext.Provider>
  );
};