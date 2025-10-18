import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Chip,
  Avatar,
  AvatarGroup,
  Skeleton,
  ToggleButton,
  ToggleButtonGroup,
  Fab,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  GridView as GridViewIcon,
  ViewTimeline as TimelineIcon,
  Fullscreen as FullscreenIcon,
  Schedule as ScheduleIcon,
  People as PeopleIcon,
  PhotoLibrary as PhotoLibraryIcon,
  PlayArrow as PlayArrowIcon,
  Favorite as FavoriteIcon,
  Comment as CommentIcon,
  Share as ShareIcon,
} from '@mui/icons-material';
import { UserAvatarImage } from '../common/UltraSmartImage';
import MomentViewer from './MomentViewer';

export default function MomentGallery({
  moments = [],
  loading = false,
  onMomentClick,
  viewMode = 'grid', // 'grid' or 'timeline'
  onViewModeChange,
  showActions = true,
  compactMode = false
}) {
  const [selectedMoment, setSelectedMoment] = useState(null);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const handleMomentClick = (moment) => {
    setSelectedMoment(moment);
    setFullscreenOpen(true);
    onMomentClick?.(moment);
  };

  const handleCloseMomentViewer = () => {
    setFullscreenOpen(false);
    setSelectedMoment(null);
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  // Loading skeleton
  if (loading) {
    return (
      <Grid container spacing={viewMode === 'grid' ? 3 : 2}>
        {Array.from({ length: 6 }).map((_, index) => (
          <Grid item xs={12} sm={viewMode === 'grid' ? 6 : 12} md={viewMode === 'grid' ? 4 : 12} key={index}>
            <Card elevation={0} sx={{ borderRadius: viewMode === 'grid' ? 3 : 2 }}>
              <Skeleton variant="rectangular" height={viewMode === 'grid' ? 200 : 120} />
              <CardContent>
                <Skeleton variant="text" height={24} width="80%" />
                <Skeleton variant="text" height={16} width="60%" sx={{ mt: 1 }} />
                <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                  <Skeleton variant="circular" width={24} height={24} />
                  <Skeleton variant="text" height={16} width="40%" />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    );
  }

  // Empty state
  if (!moments.length) {
    return (
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          px: 4,
          borderRadius: 4,
          border: '2px dashed #E2E8F0',
          backgroundColor: '#FAFBFC',
        }}
      >
        <PhotoLibraryIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}>
          No moments yet
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Moments you create will appear here in a beautiful gallery
        </Typography>
      </Box>
    );
  }

  // Grid View
  if (viewMode === 'grid') {
    return (
      <>
        <Grid container spacing={3}>
          {moments.map((moment) => (
            <Grid item xs={12} sm={6} md={4} lg={compactMode ? 3 : 4} key={moment.id}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: '1px solid #F1F5F9',
                  transition: 'all 0.3s ease-in-out',
                  backgroundColor: 'white',
                  boxShadow: '0 4px 12px rgba(40, 10, 50, 0.08)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(40, 10, 50, 0.15)',
                    borderColor: '#E2E8F0',
                  },
                }}
                onClick={() => handleMomentClick(moment)}
              >
                {/* Image/Media Section */}
                <Box sx={{ position: 'relative' }}>
                  {moment.imageUrl ? (
                    <CardMedia
                      component="img"
                      height="200"
                      image={moment.imageUrl}
                      alt={moment.title}
                      sx={{
                        objectFit: 'cover',
                        backgroundColor: 'grey.100',
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        height: 200,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'grey.50',
                        color: 'text.secondary',
                      }}
                    >
                      <PhotoLibraryIcon sx={{ fontSize: 48 }} />
                    </Box>
                  )}

                  {/* Overlay Actions */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      display: 'flex',
                      gap: 1,
                    }}
                  >
                    <Tooltip title="View Fullscreen">
                      <IconButton
                        size="small"
                        sx={{
                          backgroundColor: 'rgba(255, 255, 255, 0.9)',
                          backdropFilter: 'blur(8px)',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 1)',
                            transform: 'scale(1.1)',
                          },
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <FullscreenIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>

                  {/* Date Badge */}
                  <Chip
                    icon={<ScheduleIcon />}
                    label={formatDate(moment.timestamp)}
                    size="small"
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      left: 8,
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(8px)',
                      fontWeight: 600,
                    }}
                  />
                </Box>

                {/* Content */}
                <CardContent sx={{ p: 2.5 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 1,
                      fontSize: '1.1rem',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      color: 'text.primary',
                    }}
                  >
                    {moment.title}
                  </Typography>

                  {moment.description && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mb: 2,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        lineHeight: 1.4,
                      }}
                    >
                      {moment.description}
                    </Typography>
                  )}

                  {/* Tagged Users */}
                  {moment.taggedUserIds?.length > 0 && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <PeopleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="caption" color="text.secondary">
                        {moment.taggedUserIds.length} people tagged
                      </Typography>
                    </Box>
                  )}

                  {/* Actions */}
                  {showActions && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton size="small" sx={{ color: 'text.secondary' }}>
                          <FavoriteIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" sx={{ color: 'text.secondary' }}>
                          <CommentIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" sx={{ color: 'text.secondary' }}>
                          <ShareIcon fontSize="small" />
                        </IconButton>
                      </Box>
                      <Typography variant="caption" color="text.secondary">
                        {formatTime(moment.timestamp)}
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Fullscreen Moment Viewer */}
        <MomentViewer
          open={fullscreenOpen}
          moment={selectedMoment}
          moments={moments}
          onClose={handleCloseMomentViewer}
          onNavigate={setSelectedMoment}
        />
      </>
    );
  }

  // Timeline View
  return (
    <>
      <Box sx={{ position: 'relative' }}>
        {/* Timeline Line */}
        <Box
          sx={{
            position: 'absolute',
            left: 32,
            top: 0,
            bottom: 0,
            width: 2,
            backgroundColor: 'primary.main',
            opacity: 0.3,
            zIndex: 1,
          }}
        />

        {moments.map((moment, index) => (
          <Box key={moment.id} sx={{ position: 'relative', mb: 4 }}>
            {/* Timeline Dot */}
            <Box
              sx={{
                position: 'absolute',
                left: 24,
                top: 20,
                width: 16,
                height: 16,
                borderRadius: '50%',
                backgroundColor: 'primary.main',
                border: '3px solid white',
                boxShadow: '0 2px 8px rgba(40, 10, 50, 0.2)',
                zIndex: 2,
              }}
            />

            {/* Moment Card */}
            <Card
              elevation={0}
              sx={{
                ml: 8,
                borderRadius: 3,
                border: '1px solid #F1F5F9',
                cursor: 'pointer',
                transition: 'all 0.3s ease-in-out',
                backgroundColor: 'white',
                boxShadow: '0 4px 12px rgba(40, 10, 50, 0.06)',
                '&:hover': {
                  transform: 'translateX(8px)',
                  boxShadow: '0 8px 24px rgba(40, 10, 50, 0.12)',
                  borderColor: '#E2E8F0',
                },
              }}
              onClick={() => handleMomentClick(moment)}
            >
              <Box sx={{ display: 'flex', minHeight: 120 }}>
                {/* Image */}
                {moment.imageUrl && (
                  <CardMedia
                    component="img"
                    sx={{ width: 120, flexShrink: 0 }}
                    image={moment.imageUrl}
                    alt={moment.title}
                  />
                )}

                {/* Content */}
                <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
                        {moment.title}
                      </Typography>
                      <Chip
                        icon={<ScheduleIcon />}
                        label={formatDate(moment.timestamp)}
                        size="small"
                        variant="outlined"
                      />
                    </Box>

                    {moment.description && (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 2,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {moment.description}
                      </Typography>
                    )}
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {/* Tagged Users */}
                    {moment.taggedUserIds?.length > 0 ? (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PeopleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">
                          {moment.taggedUserIds.length} people
                        </Typography>
                      </Box>
                    ) : (
                      <Box />
                    )}

                    {/* Actions */}
                    {showActions && (
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton size="small" sx={{ color: 'text.secondary' }}>
                          <FavoriteIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" sx={{ color: 'text.secondary' }}>
                          <CommentIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" sx={{ color: 'text.secondary' }}>
                          <FullscreenIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    )}
                  </Box>
                </CardContent>
              </Box>
            </Card>
          </Box>
        ))}
      </Box>

      {/* Fullscreen Moment Viewer */}
      <MomentViewer
        open={fullscreenOpen}
        moment={selectedMoment}
        moments={moments}
        onClose={handleCloseMomentViewer}
        onNavigate={setSelectedMoment}
      />
    </>
  );
}