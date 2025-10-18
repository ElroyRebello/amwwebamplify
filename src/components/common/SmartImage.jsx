import React, { useState, useRef, useEffect } from 'react';
import { Box, Skeleton, IconButton, Fade } from '@mui/material';
import { Refresh as RefreshIcon, BrokenImage as BrokenImageIcon } from '@mui/icons-material';
import { useImageUrl } from '../../hooks/useImageUrl';
import ImageUrlResolver from '../../utils/imageUrlResolver';

/**
 * Smart Image component with automatic URL caching, refresh, and error handling
 * Perfect for S3 images that may have expiring URLs
 */
const SmartImage = ({
  src,
  alt,
  fallbackSrc = null,
  showRefreshButton = false,
  showLoadingState = true,
  enableRetry = true,
  retryDelay = 2000,
  maxRetries = 3,
  onLoad,
  onError,
  sx = {},
  skeletonProps = {},
  ...imgProps
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const imgRef = useRef(null);
  const retryTimeoutRef = useRef(null);

  console.log('[SmartImage] Rendering with:', {
    src,
    fallbackSrc,
    alt
  });

  // Use our smart image URL hook
  const { url, loading: urlLoading, error: urlError, refresh: refreshUrl } = useImageUrl(src, {
    fallbackUrl: fallbackSrc,
    autoRefresh: true
  });

  console.log('[SmartImage] Hook result:', {
    url,
    urlLoading,
    urlError: urlError?.message
  });

  // Auto-retry logic
  useEffect(() => {
    if (imageError && enableRetry && retryCount < maxRetries) {
      retryTimeoutRef.current = setTimeout(() => {
        setImageError(false);
        setRetryCount(prev => prev + 1);
        refreshUrl();
      }, retryDelay * Math.pow(2, retryCount)); // Exponential backoff
    }

    return () => {
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, [imageError, enableRetry, retryCount, maxRetries, retryDelay, refreshUrl]);

  const handleImageLoad = (event) => {
    setImageLoaded(true);
    setImageError(false);
    setRetryCount(0);
    onLoad?.(event);
  };

  const handleImageError = (event) => {
    setImageError(true);
    setImageLoaded(false);
    onError?.(event);
  };

  const handleManualRefresh = () => {
    setImageError(false);
    setImageLoaded(false);
    setRetryCount(0);
    refreshUrl();
  };

  const isLoading = urlLoading || (!imageLoaded && !imageError);
  const hasError = urlError || imageError;
  const showImage = url && !hasError;

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        ...sx
      }}
    >
      {/* Loading State */}
      {showLoadingState && isLoading && (
        <Skeleton
          variant="rectangular"
          width="100%"
          height="100%"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 1,
            ...skeletonProps.sx
          }}
          {...skeletonProps}
        />
      )}

      {/* Error State */}
      {hasError && !isLoading && (
        <Fade in timeout={300}>
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(0, 0, 0, 0.1)',
              zIndex: 2
            }}
          >
            <BrokenImageIcon
              sx={{
                fontSize: '2rem',
                color: 'text.secondary',
                mb: 1
              }}
            />
            {(showRefreshButton || enableRetry) && (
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
          </Box>
        </Fade>
      )}

      {/* Actual Image */}
      {showImage && (
        <Fade in={imageLoaded} timeout={300}>
          <Box
            component="img"
            ref={imgRef}
            src={url}
            alt={alt}
            onLoad={handleImageLoad}
            onError={handleImageError}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: imageLoaded ? 1 : 0,
              transition: 'opacity 0.3s ease-in-out',
              ...sx
            }}
            {...imgProps}
          />
        </Fade>
      )}

      {/* Manual Refresh Button (when enabled and image is loaded) */}
      {showRefreshButton && imageLoaded && !hasError && (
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
            // Show on parent hover
            '.MuiBox-root:hover &': {
              opacity: 0.7
            }
          }}
        >
          <RefreshIcon fontSize="small" />
        </IconButton>
      )}

      {/* Debug Info (only in development) */}
      {process.env.NODE_ENV === 'development' && (
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            color: 'white',
            fontSize: '10px',
            padding: '2px 4px',
            opacity: 0,
            transition: 'opacity 0.2s',
            zIndex: 4,
            '.MuiBox-root:hover &': {
              opacity: 1
            }
          }}
        >
          {urlLoading && 'Loading URL...'}
          {urlError && `URL Error: ${urlError.message}`}
          {imageError && `Image Error (Retry ${retryCount}/${maxRetries})`}
          {imageLoaded && 'Loaded'}
        </Box>
      )}
    </Box>
  );
};

export default SmartImage;

/**
 * Preset components for common use cases
 */

// For story thumbnails
export const StoryImage = (props) => (
  <SmartImage
    enableRetry={true}
    maxRetries={3}
    showLoadingState={true}
    fallbackSrc="https://via.placeholder.com/300x160/280A32/ffffff?text=Story"
    {...props}
  />
);

// For user avatars
export const AvatarImage = (props) => (
  <SmartImage
    enableRetry={true}
    maxRetries={2}
    showLoadingState={true}
    fallbackSrc="https://via.placeholder.com/40x40/280A32/ffffff?text=User"
    sx={{
      borderRadius: '50%',
      ...props.sx
    }}
    {...props}
  />
);

// For chapter/moment images
export const ChapterImage = (props) => (
  <SmartImage
    enableRetry={true}
    maxRetries={3}
    showLoadingState={true}
    showRefreshButton={true}
    fallbackSrc="https://via.placeholder.com/400x300/280A32/ffffff?text=Chapter"
    {...props}
  />
);