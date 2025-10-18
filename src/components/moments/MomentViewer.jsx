import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  IconButton,
  Typography,
  Chip,
  Avatar,
  AvatarGroup,
  Fade,
  Backdrop,
  Tooltip,
  Button,
  Divider,
  CardActions,
} from '@mui/material';
import {
  Close as CloseIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  Schedule as ScheduleIcon,
  People as PeopleIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Comment as CommentIcon,
  Share as ShareIcon,
  PhotoLibrary as PhotoLibraryIcon,
  Fullscreen as FullscreenIcon,
  FullscreenExit as FullscreenExitIcon,
} from '@mui/icons-material';
import { UserAvatarImage } from '../common/UltraSmartImage';

export default function MomentViewer({
  open = false,
  moment = null,
  moments = [],
  onClose,
  onNavigate,
  onFavorite,
  onComment,
  onShare,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [liked, setLiked] = useState(false);

  // Update current index when moment changes
  useEffect(() => {
    if (moment && moments.length > 0) {
      const index = moments.findIndex(m => m.id === moment.id);
      setCurrentIndex(index >= 0 ? index : 0);
    }
  }, [moment, moments]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (!open) return;

      switch (event.key) {
        case 'Escape':
          handleClose();
          break;
        case 'ArrowLeft':
          handlePrevious();
          break;
        case 'ArrowRight':
          handleNext();
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [open, currentIndex]);

  const handleClose = () => {
    setIsFullscreen(false);
    onClose?.();
  };

  const handlePrevious = () => {
    if (moments.length === 0) return;
    const newIndex = currentIndex > 0 ? currentIndex - 1 : moments.length - 1;
    setCurrentIndex(newIndex);
    onNavigate?.(moments[newIndex]);
  };

  const handleNext = () => {
    if (moments.length === 0) return;
    const newIndex = currentIndex < moments.length - 1 ? currentIndex + 1 : 0;
    setCurrentIndex(newIndex);
    onNavigate?.(moments[newIndex]);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleLike = () => {
    setLiked(!liked);
    onFavorite?.(moment);
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  if (!moment) return null;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth={false}
      fullScreen={isFullscreen}
      PaperProps={{
        sx: {
          bgcolor: 'rgba(0, 0, 0, 0.95)',
          backdropFilter: 'blur(20px)',
          m: isFullscreen ? 0 : 2,
          borderRadius: isFullscreen ? 0 : 4,
          maxWidth: isFullscreen ? '100vw' : '90vw',
          maxHeight: isFullscreen ? '100vh' : '90vh',
          overflow: 'hidden',
        },
      }}
      TransitionComponent={Fade}
      TransitionProps={{ timeout: 300 }}
      BackdropComponent={Backdrop}
      BackdropProps={{
        sx: { bgcolor: 'rgba(0, 0, 0, 0.9)' },
      }}
    >
      <DialogContent sx={{ p: 0, position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header Controls */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 10,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            p: 2,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.8) 0%, transparent 100%)',
          }}
        >
          {/* Left Controls */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Tooltip title="Close (Esc)">
              <IconButton onClick={handleClose} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}>
                <CloseIcon />
              </IconButton>
            </Tooltip>

            {moments.length > 1 && (
              <>
                <Tooltip title="Previous (←)">
                  <IconButton onClick={handlePrevious} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}>
                    <ArrowBackIcon />
                  </IconButton>
                </Tooltip>

                <Typography variant="body2" sx={{ color: 'white', mx: 1 }}>
                  {currentIndex + 1} of {moments.length}
                </Typography>

                <Tooltip title="Next (→)">
                  <IconButton onClick={handleNext} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}>
                    <ArrowForwardIcon />
                  </IconButton>
                </Tooltip>
              </>
            )}
          </Box>

          {/* Right Controls */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Tooltip title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen (F)'}>
              <IconButton onClick={toggleFullscreen} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}>
                {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* Main Content Area */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            p: 4,
            pt: 8,
            pb: 10,
          }}
        >
          {/* Navigation Areas */}
          {moments.length > 1 && (
            <>
              <Box
                onClick={handlePrevious}
                sx={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: '15%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  pl: 2,
                  zIndex: 5,
                  '&:hover .nav-icon': {
                    opacity: 1,
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <IconButton
                  className="nav-icon"
                  sx={{
                    color: 'white',
                    bgcolor: 'rgba(255,255,255,0.1)',
                    opacity: 0,
                    transition: 'all 0.3s ease',
                  }}
                >
                  <ArrowBackIcon />
                </IconButton>
              </Box>

              <Box
                onClick={handleNext}
                sx={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                  bottom: 0,
                  width: '15%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  pr: 2,
                  zIndex: 5,
                  '&:hover .nav-icon': {
                    opacity: 1,
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <IconButton
                  className="nav-icon"
                  sx={{
                    color: 'white',
                    bgcolor: 'rgba(255,255,255,0.1)',
                    opacity: 0,
                    transition: 'all 0.3s ease',
                  }}
                >
                  <ArrowForwardIcon />
                </IconButton>
              </Box>
            </>
          )}

          {/* Image/Media Display */}
          <Box
            sx={{
              maxWidth: '100%',
              maxHeight: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {moment.imageUrl ? (
              <Box
                component="img"
                src={moment.imageUrl}
                alt={moment.title}
                sx={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                  borderRadius: 2,
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                }}
              />
            ) : (
              <Box
                sx={{
                  width: 400,
                  height: 300,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'rgba(255,255,255,0.1)',
                  borderRadius: 4,
                  border: '2px dashed rgba(255,255,255,0.3)',
                }}
              >
                <PhotoLibraryIcon sx={{ fontSize: 64, color: 'rgba(255,255,255,0.5)', mb: 2 }} />
                <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  No image available
                </Typography>
              </Box>
            )}
          </Box>
        </Box>

        {/* Bottom Info Panel */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(0deg, rgba(0,0,0,0.9) 0%, transparent 100%)',
            p: 3,
            pt: 6,
          }}
        >
          <Box sx={{ maxWidth: 800, mx: 'auto' }}>
            {/* Title and Date */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Typography
                variant="h4"
                sx={{
                  color: 'white',
                  fontWeight: 700,
                  flex: 1,
                  mr: 2,
                }}
              >
                {moment.title}
              </Typography>

              <Chip
                icon={<ScheduleIcon />}
                label={formatDate(moment.timestamp)}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.15)',
                  color: 'white',
                  fontWeight: 600,
                  '& .MuiChip-icon': { color: 'white' },
                }}
              />
            </Box>

            {/* Description */}
            {moment.description && (
              <Typography
                variant="body1"
                sx={{
                  color: 'rgba(255,255,255,0.9)',
                  mb: 3,
                  lineHeight: 1.6,
                }}
              >
                {moment.description}
              </Typography>
            )}

            {/* Tagged Users */}
            {moment.taggedUserIds?.length > 0 && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PeopleIcon sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    Tagged:
                  </Typography>
                </Box>
                <AvatarGroup max={4} sx={{ '& .MuiAvatar-root': { width: 32, height: 32, border: '2px solid rgba(255,255,255,0.3)' } }}>
                  {moment.taggedUserIds.map((userId, index) => (
                    <Tooltip key={userId} title={`User ${userId}`}>
                      <Avatar>
                        <UserAvatarImage userId={userId} size={32} />
                      </Avatar>
                    </Tooltip>
                  ))}
                </AvatarGroup>
              </Box>
            )}

            <Divider sx={{ bgcolor: 'rgba(255,255,255,0.2)', mb: 2 }} />

            {/* Actions */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title={liked ? 'Unlike' : 'Like'}>
                  <IconButton onClick={handleLike} sx={{ color: liked ? '#ff4081' : 'rgba(255,255,255,0.7)' }}>
                    {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>
                </Tooltip>

                <Tooltip title="Comment">
                  <IconButton
                    onClick={() => onComment?.(moment)}
                    sx={{ color: 'rgba(255,255,255,0.7)' }}
                  >
                    <CommentIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Share">
                  <IconButton
                    onClick={() => onShare?.(moment)}
                    sx={{ color: 'rgba(255,255,255,0.7)' }}
                  >
                    <ShareIcon />
                  </IconButton>
                </Tooltip>
              </Box>

              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                {formatTime(moment.timestamp)}
              </Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}