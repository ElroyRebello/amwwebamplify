import { useState, useEffect } from 'react';
import imageUrlCache from '../../services/imageUrlCache';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Box,
  Typography,
  Chip,
  Avatar,
  Divider,
  Button,
  CircularProgress,
} from '@mui/material';
import {
  Close as CloseIcon,
  NavigateBefore as PrevIcon,
  NavigateNext as NextIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
  Image as ImageIcon,
} from '@mui/icons-material';

export default function ViewMomentDialog({
  open,
  onClose,
  moment,
  storyMembers = [],
  onEdit,
  onDelete,
}) {
  const [imageError, setImageError] = useState(false);
  const [mediaUrl, setMediaUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch media URL from S3 key if needed
  useEffect(() => {
    const fetchMediaUrl = async () => {
      if (!moment) return;

      // If we have a valid imageUrl, use it
      if (moment.imageUrl && moment.imageUrl.startsWith('http')) {
        setMediaUrl(moment.imageUrl);
        return;
      }

      // Otherwise, try to generate URL from mediaId
      if (moment.mediaId) {
        setLoading(true);
        try {
          console.log('Fetching signed URL for mediaId:', moment.mediaId);
          const url = await imageUrlCache.getImageUrl(moment.mediaId);
          console.log('Generated signed URL:', url);
          setMediaUrl(url);
        } catch (error) {
          console.error('Failed to generate URL from mediaId:', error);
          setImageError(true);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchMediaUrl();
  }, [moment]);

  if (!moment) {
    return null;
  }

  const formatDate = (timestamp) => {
    if (!timestamp) return 'No date';
    try {
      const date = new Date(parseInt(timestamp));
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (e) {
      return 'Invalid date';
    }
  };

  const taggedUser = storyMembers.find(member => member.userId === moment.taggedUserId);
  const taggedUserName = taggedUser
    ? `${taggedUser.user?.name || ''} ${taggedUser.user?.lastName || ''}`.trim()
    : null;

  // Enhanced video detection
  const isVideo =
    moment?.mediaType === 'video' ||
    moment?.mediaId?.match(/\.(mp4|webm|ogg|mov)$/i) ||
    moment?.imageUrl?.match(/\.(mp4|webm|ogg|mov)$/i) ||
    mediaUrl?.match(/\.(mp4|webm|ogg|mov)$/i);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          maxHeight: '90vh',
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 2,
          pt: 3,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
          <ImageIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {moment.title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {formatDate(moment.timestamp)}
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 3, pb: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Moment Image/Media */}
          {loading && (
            <Box
              sx={{
                width: '100%',
                minHeight: 300,
                borderRadius: 2,
                backgroundColor: 'background.default',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <CircularProgress />
              <Typography color="text.secondary">Loading media...</Typography>
            </Box>
          )}

          {!loading && mediaUrl && !imageError && (
            <Box
              sx={{
                width: '100%',
                borderRadius: 2,
                overflow: 'hidden',
                backgroundColor: 'background.default',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: 300,
                maxHeight: 500,
              }}
            >
              {isVideo ? (
                <video
                  key={mediaUrl}
                  src={mediaUrl}
                  controls
                  controlsList="nodownload"
                  playsInline
                  style={{
                    maxWidth: '100%',
                    maxHeight: '500px',
                    objectFit: 'contain',
                    borderRadius: '8px',
                  }}
                  onError={handleImageError}
                >
                  <source src={mediaUrl} type="video/mp4" />
                  <source src={mediaUrl} type="video/webm" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img
                  src={mediaUrl}
                  alt={moment.title}
                  onError={handleImageError}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '500px',
                    objectFit: 'contain',
                  }}
                />
              )}
            </Box>
          )}

          {!loading && (imageError || (!mediaUrl && !moment.imageUrl)) && (
            <Box
              sx={{
                width: '100%',
                minHeight: 200,
                borderRadius: 2,
                backgroundColor: 'background.default',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                border: '1px dashed',
                borderColor: 'divider',
              }}
            >
              <Box sx={{ textAlign: 'center' }}>
                <ImageIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
                <Typography color="text.secondary">
                  {isVideo ? 'Video unavailable' : 'Image unavailable'}
                </Typography>
              </Box>
            </Box>
          )}

          {/* Date */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
            <Typography variant="body2" color="text.secondary">
              <strong>Date:</strong> {formatDate(moment.timestamp)}
            </Typography>
          </Box>

          {/* Description */}
          {moment.description && (
            <>
              <Divider />
              <Box>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                  Description
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    whiteSpace: 'pre-wrap',
                    lineHeight: 1.6,
                    color: 'text.secondary',
                  }}
                >
                  {moment.description}
                </Typography>
              </Box>
            </>
          )}

          {/* Tagged User */}
          {taggedUserName && (
            <>
              <Divider />
              <Box>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PersonIcon />
                  Tagged Person
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar
                    src={taggedUser?.user?.imageUrl}
                    sx={{
                      width: 48,
                      height: 48,
                      backgroundColor: '#CE7CDE',
                    }}
                  >
                    {taggedUser?.user?.name?.[0]?.toUpperCase() || '?'}
                  </Avatar>
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {taggedUserName}
                    </Typography>
                    {taggedUser?.user?.email && (
                      <Typography variant="body2" color="text.secondary">
                        {taggedUser.user.email}
                      </Typography>
                    )}
                  </Box>
                </Box>
              </Box>
            </>
          )}

          {/* Metadata */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              backgroundColor: 'background.default',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
              <strong>Created:</strong> {new Date(moment.createdAt).toLocaleString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Typography>
            {moment.order && (
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                <strong>Order:</strong> {moment.order}
              </Typography>
            )}
            {moment.mediaId && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  display: 'block',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                <strong>Media ID:</strong> {moment.mediaId}
              </Typography>
            )}
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 2, gap: 1 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            px: 3,
          }}
        >
          Close
        </Button>
        {onEdit && (
          <Button
            onClick={() => {
              onEdit(moment);
              onClose();
            }}
            variant="outlined"
            color="primary"
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              px: 3,
            }}
          >
            Edit
          </Button>
        )}
        {onDelete && (
          <Button
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this moment?')) {
                onDelete(moment);
                onClose();
              }
            }}
            variant="outlined"
            color="error"
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              px: 3,
            }}
          >
            Delete
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
