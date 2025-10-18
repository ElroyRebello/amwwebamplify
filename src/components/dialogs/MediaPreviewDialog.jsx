import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Typography,
} from '@mui/material';
import {
  Close as CloseIcon,
  NavigateBefore as PrevIcon,
  NavigateNext as NextIcon,
} from '@mui/icons-material';

export default function MediaPreviewDialog({ open, onClose, media = [], initialIndex = 0 }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  if (!media || media.length === 0) {
    return null;
  }

  const currentMedia = media[currentIndex];

  // Enhanced video detection - check multiple sources
  const isVideo =
    currentMedia?.type === 'video' ||
    currentMedia?.isVideo ||
    currentMedia?.mimeType?.startsWith('video/') ||
    currentMedia?.url?.match(/\.(mp4|webm|ogg|mov)$/i) ||
    currentMedia?.preview?.match(/\.(mp4|webm|ogg|mov)$/i) ||
    currentMedia?.name?.match(/\.(mp4|webm|ogg|mov)$/i);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : media.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < media.length - 1 ? prev + 1 : 0));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      handleNext();
    } else if (event.key === 'Escape') {
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      maxWidth={false}
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: 'rgba(0, 0, 0, 0.95)',
          maxWidth: '90vw',
          maxHeight: '90vh',
          m: 2,
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 2,
          color: 'white',
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ color: 'white' }}>
            {currentMedia?.name || 'Media Preview'}
          </Typography>
          {currentMedia?.caption && (
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
              {currentMedia.caption}
            </Typography>
          )}
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {media.length > 1 && (
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', mr: 2, lineHeight: '40px' }}>
              {currentIndex + 1} / {media.length}
            </Typography>
          )}
          <IconButton onClick={onClose} sx={{ color: 'white' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent
        sx={{
          p: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          minHeight: '60vh',
        }}
      >
        {media.length > 1 && (
          <>
            <IconButton
              onClick={handlePrev}
              sx={{
                position: 'absolute',
                left: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                zIndex: 1,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                },
              }}
            >
              <PrevIcon />
            </IconButton>
            <IconButton
              onClick={handleNext}
              sx={{
                position: 'absolute',
                right: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                zIndex: 1,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                },
              }}
            >
              <NextIcon />
            </IconButton>
          </>
        )}

        <Box
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 4,
          }}
        >
          {isVideo ? (
            <video
              key={currentMedia.url || currentMedia.preview}
              src={currentMedia.url || currentMedia.preview}
              controls
              autoPlay
              controlsList="nodownload"
              playsInline
              style={{
                maxWidth: '100%',
                maxHeight: '70vh',
                objectFit: 'contain',
                borderRadius: '8px',
                backgroundColor: '#000',
              }}
              onError={(e) => {
                console.error('Video playback error:', e);
              }}
            >
              <source src={currentMedia.url || currentMedia.preview} type="video/mp4" />
              <source src={currentMedia.url || currentMedia.preview} type="video/webm" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <img
              src={currentMedia.url || currentMedia.preview}
              alt={currentMedia.name}
              style={{
                maxWidth: '100%',
                maxHeight: '70vh',
                objectFit: 'contain',
              }}
            />
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
