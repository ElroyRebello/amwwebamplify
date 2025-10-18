import { useState, useRef } from 'react';
import {
  Box,
  Button,
  Typography,
  LinearProgress,
  IconButton,
  Alert,
  Avatar,
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Close as CloseIcon,
  Image as ImageIcon,
} from '@mui/icons-material';
import { ImageService } from '../../services/imageService';

export default function ImageUpload({
  onImageUploaded,
  onImageRemoved,
  initialImage = null,
  prefix = 'stories',
  disabled = false,
  size = 'medium', // 'small' | 'medium' | 'large'
}) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(initialImage);
  const [uploadedImageKey, setUploadedImageKey] = useState(null);

  const fileInputRef = useRef(null);

  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { width: 120, height: 120, iconSize: 32 };
      case 'large':
        return { width: 200, height: 200, iconSize: 48 };
      default:
        return { width: 160, height: 160, iconSize: 40 };
    }
  };

  const { width, height, iconSize } = getSizeConfig();

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleFileUpload = async (file) => {
    setError('');
    setUploading(true);
    setProgress(0);

    try {
      // Create preview
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);

      // Upload to S3
      const result = await ImageService.uploadImage(
        file,
        prefix,
        (progressPercent) => setProgress(progressPercent),
        true // Request URL for backward compatibility
      );

      if (result.success) {
        setUploadedImageKey(result.key);
        onImageUploaded?.(result.url, result.key);
        setProgress(100);
      } else {
        setError(result.error);
        setPreview(null);
      }
    } catch (err) {
      setError('Failed to upload image. Please try again.');
      setPreview(null);
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = async () => {
    if (uploadedImageKey) {
      // Delete from S3
      await ImageService.deleteImage(uploadedImageKey);
    }

    // Clean up preview URL if it's a blob
    if (preview && preview.startsWith('blob:')) {
      URL.revokeObjectURL(preview);
    }

    setPreview(null);
    setUploadedImageKey(null);
    setError('');
    setProgress(0);
    onImageRemoved?.();

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    if (!disabled && !uploading) {
      fileInputRef.current?.click();
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    if (!disabled && !uploading) {
      event.dataTransfer.dropEffect = 'copy';
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    if (disabled || uploading) return;

    const files = event.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  return (
    <Box>
      {/* Upload Area */}
      <Box
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        sx={{
          width,
          height,
          border: '2px dashed',
          borderColor: error ? 'error.main' : preview ? 'primary.main' : 'grey.300',
          borderRadius: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: disabled || uploading ? 'default' : 'pointer',
          backgroundColor: preview ? 'transparent' : 'grey.50',
          transition: 'all 0.3s ease',
          position: 'relative',
          overflow: 'hidden',
          '&:hover': disabled || uploading ? {} : {
            borderColor: 'primary.main',
            backgroundColor: 'primary.lighter',
          },
        }}
      >
        {preview ? (
          // Image Preview
          <>
            <img
              src={preview}
              alt="Preview"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '10px',
              }}
            />

            {/* Remove Button */}
            {!disabled && !uploading && (
              <IconButton
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveImage();
                }}
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  color: 'white',
                  width: 32,
                  height: 32,
                  '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                  },
                }}
                size="small"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            )}

            {/* Progress Overlay */}
            {uploading && (
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(40, 10, 50, 0.8)', // Brand color overlay
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  borderRadius: '10px',
                }}
              >
                <CloudUploadIcon sx={{ fontSize: iconSize, mb: 1 }} />
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                  Uploading... {progress}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={progress}
                  sx={{
                    width: '80%',
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: 'rgba(206, 124, 222, 0.3)', // Secondary brand color
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: '#CE7CDE', // Secondary brand color
                    },
                  }}
                />
              </Box>
            )}
          </>
        ) : (
          // Upload Placeholder
          <>
            {uploading ? (
              <CloudUploadIcon
                sx={{
                  fontSize: iconSize,
                  color: 'primary.main',
                  mb: 1
                }}
              />
            ) : (
              <ImageIcon
                sx={{
                  fontSize: iconSize,
                  color: 'grey.400',
                  mb: 1
                }}
              />
            )}

            <Typography
              variant="body2"
              color="text.secondary"
              align="center"
              sx={{ px: 2 }}
            >
              {uploading ? 'Uploading...' : 'Click or drag image here'}
            </Typography>

            {!uploading && (
              <Typography
                variant="caption"
                color="text.disabled"
                align="center"
                sx={{ mt: 0.5 }}
              >
                JPEG, PNG, WebP (max 5MB)
              </Typography>
            )}

            {uploading && (
              <Box sx={{ width: '80%', mt: 2 }}>
                <LinearProgress
                  variant="determinate"
                  value={progress}
                  sx={{
                    borderRadius: 1,
                    backgroundColor: 'grey.200',
                  }}
                />
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mt: 0.5, display: 'block', textAlign: 'center' }}
                >
                  {progress}%
                </Typography>
              </Box>
            )}
          </>
        )}
      </Box>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
        disabled={disabled || uploading}
      />

      {/* Error Display */}
      {error && (
        <Alert
          severity="error"
          sx={{
            mt: 2,
            borderRadius: 2,
            '& .MuiAlert-message': {
              fontSize: '0.875rem',
            },
          }}
        >
          {error}
        </Alert>
      )}

      {/* Upload Button (Alternative) */}
      {!preview && !uploading && (
        <Button
          variant="outlined"
          startIcon={<CloudUploadIcon />}
          onClick={handleClick}
          disabled={disabled}
          sx={{
            mt: 2,
            width: '100%',
            borderRadius: 2,
            textTransform: 'none',
            borderColor: 'grey.300',
            color: 'text.secondary',
            '&:hover': {
              borderColor: 'primary.main',
              backgroundColor: 'primary.lighter',
            },
          }}
        >
          Choose Image
        </Button>
      )}
    </Box>
  );
}