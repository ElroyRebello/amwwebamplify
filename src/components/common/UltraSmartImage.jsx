import React, { useState, useRef, useEffect } from 'react';
import { Box, Skeleton, IconButton, Fade, CircularProgress } from '@mui/material';
import { Refresh as RefreshIcon, BrokenImage as BrokenImageIcon, CloudOff as CloudOffIcon } from '@mui/icons-material';
import { useResolvedImageUrl } from '../../hooks/useResolvedImageUrl';

/**
 * Ultra Smart Image Component
 * Production-ready image component that handles all edge cases
 */
const UltraSmartImage = ({
  src,
  alt,
  fallbackSrc = 'https://via.placeholder.com/300x160/280A32/ffffff?text=Image',
  showRefreshButton = false,
  showLoadingState = true,
  enableRetry = true,
  retryDelay = 1000,
  maxRetries = 3,
  onLoad,
  onError,
  sx = {},
  skeletonProps = {},
  debugMode = false,
  ...imgProps
}) => {
  const [imageState, setImageState] = useState('loading'); // loading | loaded | error
  const [retryCount, setRetryCount] = useState(0);
  const [imageError, setImageError] = useState(null);
  const imgRef = useRef(null);
  const retryTimeoutRef = useRef(null);

  // Use the resolved URL hook
  const { url, loading: urlLoading, error: urlError, refresh: refreshUrl } = useResolvedImageUrl(src, {
    fallbackUrl: fallbackSrc,
    autoResolve: true
  });

  // Debug logging
  useEffect(() => {
    if (debugMode) {
      console.log('[UltraSmartImage] State:', {
        src,
        url,
        urlLoading,
        urlError: urlError?.message,
        imageState,
        retryCount
      });
    }
  }, [src, url, urlLoading, urlError, imageState, retryCount, debugMode]);

  // Handle image load
  const handleImageLoad = (event) => {
    console.log('[UltraSmartImage] Image loaded successfully');
    setImageState('loaded');
    setImageError(null);
    setRetryCount(0);
    onLoad?.(event);
  };

  // Handle image error
  const handleImageError = (event) => {
    console.error('[UltraSmartImage] Image load error:', {
      src,
      url,
      error: event
    });
    setImageState('error');
    setImageError('Failed to load image');
    onError?.(event);

    // Auto-retry logic
    if (enableRetry && retryCount < maxRetries) {
      const delay = retryDelay * Math.pow(2, retryCount); // Exponential backoff
      console.log(`[UltraSmartImage] Retrying in ${delay}ms (attempt ${retryCount + 1}/${maxRetries})`);

      retryTimeoutRef.current = setTimeout(() => {
        setRetryCount(prev => prev + 1);
        setImageState('loading');
        setImageError(null);
        refreshUrl(); // Refresh the URL
      }, delay);
    }
  };

  // Handle manual refresh
  const handleManualRefresh = () => {
    console.log('[UltraSmartImage] Manual refresh triggered');
    setImageState('loading');
    setImageError(null);
    setRetryCount(0);
    refreshUrl();
  };

  // Cleanup retry timeout
  useEffect(() => {
    return () => {
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, []);

  // Reset state when src changes
  useEffect(() => {
    setImageState('loading');
    setImageError(null);
    setRetryCount(0);
  }, [src]);

  // Determine what to show
  const showLoading = showLoadingState && (urlLoading || imageState === 'loading');
  const showError = !urlLoading && (urlError || imageState === 'error');
  const showImage = url && !urlError;

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: '#f0f0f0',
        ...sx
      }}
    >
      {/* Loading State */}
      {showLoading && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(40, 10, 50, 0.1)',
            zIndex: 2
          }}
        >
          {urlLoading ? (
            <CircularProgress size={30} sx={{ color: 'primary.main' }} />
          ) : (
            <Skeleton
              variant="rectangular"
              width="100%"
              height="100%"
              sx={skeletonProps.sx}
              {...skeletonProps}
            />
          )}
        </Box>
      )}

      {/* Error State */}
      {showError && (
        <Fade in timeout={300}>
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(40, 10, 50, 0.2)',
              zIndex: 2
            }}
          >
            {urlError ? (
              <CloudOffIcon sx={{ fontSize: '3rem', color: 'text.secondary', mb: 1 }} />
            ) : (
              <BrokenImageIcon sx={{ fontSize: '3rem', color: 'text.secondary', mb: 1 }} />
            )}

            {(showRefreshButton || enableRetry) && retryCount >= maxRetries && (
              <IconButton
                size="small"
                onClick={handleManualRefresh}
                sx={{
                  backgroundColor: 'background.paper',
                  '&:hover': {
                    backgroundColor: 'background.default'
                  }
                }}
              >
                <RefreshIcon fontSize="small" />
              </IconButton>
            )}

            {retryCount < maxRetries && enableRetry && (
              <Box sx={{ mt: 1, color: 'text.secondary', fontSize: '0.75rem' }}>
                Retrying... ({retryCount}/{maxRetries})
              </Box>
            )}
          </Box>
        </Fade>
      )}

      {/* Actual Image */}
      {showImage && (
        <Fade in={imageState === 'loaded'} timeout={500}>
          <Box
            component="img"
            ref={imgRef}
            src={url}
            alt={alt}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: imageState === 'loaded' ? 'block' : 'none',
              ...sx
            }}
            {...imgProps}
          />
        </Fade>
      )}

      {/* Manual Refresh Button */}
      {showRefreshButton && imageState === 'loaded' && (
        <IconButton
          size="small"
          onClick={handleManualRefresh}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            opacity: 0,
            transition: 'opacity 0.2s ease-in-out',
            zIndex: 3,
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              opacity: 1
            },
            '.MuiBox-root:hover &': {
              opacity: 0.7
            }
          }}
        >
          <RefreshIcon fontSize="small" />
        </IconButton>
      )}

      {/* Debug Overlay */}
      {debugMode && (
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            color: 'white',
            fontSize: '10px',
            padding: '4px',
            zIndex: 5,
            fontFamily: 'monospace'
          }}
        >
          <div>src: {src?.substring(0, 30)}...</div>
          <div>url: {url?.substring(0, 30)}...</div>
          <div>state: {imageState}</div>
          <div>retries: {retryCount}/{maxRetries}</div>
          {urlError && <div>urlError: {urlError.message}</div>}
          {imageError && <div>imgError: {imageError}</div>}
        </Box>
      )}
    </Box>
  );
};

export default UltraSmartImage;

/**
 * Preset Components for Common Use Cases
 */

// Story Card Images
export const StoryCardImage = (props) => (
  <UltraSmartImage
    enableRetry={true}
    maxRetries={3}
    showLoadingState={true}
    fallbackSrc="https://via.placeholder.com/300x160/280A32/ffffff?text=Story"
    debugMode={false}
    {...props}
  />
);

// User Avatar Images
export const UserAvatarImage = (props) => (
  <UltraSmartImage
    enableRetry={true}
    maxRetries={2}
    showLoadingState={true}
    fallbackSrc="https://via.placeholder.com/100x100/280A32/ffffff?text=User"
    sx={{
      borderRadius: '50%',
      ...props.sx
    }}
    {...props}
  />
);

// Chapter/Moment Images
export const ChapterMomentImage = (props) => (
  <UltraSmartImage
    enableRetry={true}
    maxRetries={3}
    showLoadingState={true}
    showRefreshButton={true}
    fallbackSrc="https://via.placeholder.com/400x300/280A32/ffffff?text=Moment"
    debugMode={false}
    {...props}
  />
);