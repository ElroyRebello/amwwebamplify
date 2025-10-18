import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Fab,
  Avatar,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Skeleton,
  Container,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  People as PeopleIcon,
  Lock as LockIcon,
  LockOpen as LockOpenIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Share as ShareIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { StoryService } from '../services/storyService';
import CreateStoryDialog from '../components/dialogs/CreateStoryDialog';


function StoryCard({ story, onMenuAction, navigate }) {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMenuClick = (action) => {
    onMenuAction(action, story);
    handleMenuClose();
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 4,
        overflow: 'hidden',
        transition: 'all 0.3s ease-in-out',
        cursor: 'pointer',
        border: '1px solid #F1F5F9',
        backgroundColor: 'white',
        boxShadow: '0 8px 24px rgba(40, 10, 50, 0.08)',
        '&:hover': {
          transform: 'translateY(-12px)',
          boxShadow: '0 24px 48px rgba(40, 10, 50, 0.18)',
          borderColor: '#E2E8F0',
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="140"
          image={story.imageUrl}
          alt={story.title}
          sx={{
            objectFit: 'cover',
            background: 'linear-gradient(135deg, #280A32 0%, #CE7CDE 100%)',
            transition: 'transform 0.3s ease-in-out',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            display: 'flex',
            gap: 1,
          }}
        >
          {story.locked ? (
            <Chip
              icon={<LockIcon />}
              label="Locked"
              size="small"
              sx={{
                backgroundColor: 'rgba(239, 68, 68, 0.95)',
                color: 'white',
                fontWeight: 600,
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            />
          ) : (
            <Chip
              icon={<LockOpenIcon />}
              label="Open"
              size="small"
              sx={{
                backgroundColor: 'rgba(16, 185, 129, 0.95)',
                color: 'white',
                fontWeight: 600,
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            />
          )}
          <IconButton
            size="small"
            onClick={handleMenuOpen}
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 1)',
                transform: 'scale(1.1)',
              },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            <MoreVertIcon />
          </IconButton>
        </Box>
        <Box
          sx={{
            position: 'absolute',
            bottom: 12,
            left: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Avatar
            sx={{
              width: 36,
              height: 36,
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              color: 'primary.main',
              fontSize: '0.875rem',
              fontWeight: 700,
              backdropFilter: 'blur(8px)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            {story.storyUsers?.items?.length || 1}
          </Avatar>
          <Chip
            icon={<PeopleIcon />}
            label={`${story.storyUsers?.items?.length || 1} people`}
            size="small"
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              color: 'primary.main',
              fontWeight: 600,
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          />
        </Box>
      </Box>

      <CardContent sx={{ flex: 1, p: 2.5 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            mb: 1.5,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            color: 'primary.main',
            fontSize: '1.1rem',
          }}
        >
          {story.title}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
          <Box sx={{
            textAlign: 'center',
            p: 1.25,
            borderRadius: 2,
            backgroundColor: '#F8FAFC',
            border: '1px solid #F1F5F9',
            flex: 1
          }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#CE7CDE', mb: 0.25, fontSize: '1rem' }}>
              {story.chapters?.items?.length || 0}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, fontSize: '0.7rem' }}>
              Chapters
            </Typography>
          </Box>
          <Box sx={{
            textAlign: 'center',
            p: 1.25,
            borderRadius: 2,
            backgroundColor: '#F8FAFC',
            border: '1px solid #F1F5F9',
            flex: 1
          }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#4F8EF7', mb: 0.25, fontSize: '1rem' }}>
              {story.chapters?.items?.reduce((total, chapter) =>
                total + (chapter.moments?.items?.length || 0), 0) || 0}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, fontSize: '0.7rem' }}>
              Moments
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, fontSize: '0.8rem' }}>
            Code: <Box component="span" sx={{ color: 'primary.main', fontWeight: 700 }}>{story.inviteCode}</Box>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, fontSize: '0.75rem' }}>
            {new Date(story.updatedAt).toLocaleDateString()}
          </Typography>
        </Box>

        <Button
          fullWidth
          variant="contained"
          startIcon={<VisibilityIcon />}
          onClick={() => navigate(`/stories/${story.id}`)}
          sx={{
            borderRadius: 3,
            textTransform: 'none',
            fontWeight: 700,
            py: 1,
            fontSize: '0.875rem',
            background: 'linear-gradient(135deg, #280A32 0%, #CE7CDE 100%)',
            boxShadow: '0 6px 20px rgba(40, 10, 50, 0.2)',
            '&:hover': {
              background: 'linear-gradient(135deg, #CE7CDE 0%, #280A32 100%)',
              boxShadow: '0 10px 28px rgba(40, 10, 50, 0.3)',
              transform: 'translateY(-2px)',
            },
            transition: 'all 0.3s ease-in-out',
          }}
        >
          View Story
        </Button>
      </CardContent>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem onClick={() => handleMenuClick('edit')}>
          <EditIcon sx={{ mr: 2 }} /> Edit
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick('share')}>
          <ShareIcon sx={{ mr: 2 }} /> Share
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick('delete')} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 2 }} /> Delete
        </MenuItem>
      </Menu>
    </Card>
  );
}

function StoryCardSkeleton() {
  return (
    <Card sx={{
      height: '100%',
      borderRadius: 4,
      border: '1px solid #F1F5F9',
      boxShadow: '0 8px 24px rgba(40, 10, 50, 0.08)',
    }}>
      <Skeleton variant="rectangular" height={140} />
      <CardContent sx={{ p: 2.5 }}>
        <Skeleton variant="text" height={24} sx={{ mb: 1.5 }} />
        <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
          <Skeleton variant="rectangular" width="100%" height={40} sx={{ borderRadius: 2 }} />
          <Skeleton variant="rectangular" width="100%" height={40} sx={{ borderRadius: 2 }} />
        </Box>
        <Skeleton variant="text" height={16} sx={{ mb: 2 }} />
        <Skeleton variant="rectangular" height={36} sx={{ borderRadius: 3 }} />
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [error, setError] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchStories();

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        fetchStories();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const fetchStories = async () => {
    setLoading(true);
    setError('');

    try {
      console.log('Dashboard: Fetching stories...');
      const result = await StoryService.getUserStories();
      console.log('Dashboard: Stories result:', result);

      if (result.success) {
        // Ensure stories is always an array
        const storiesArray = Array.isArray(result.stories) ? result.stories : [];
        setStories(storiesArray);
        console.log('Dashboard: Successfully loaded', storiesArray.length, 'stories');
      } else {
        const errorMessage = result.error || 'Failed to load stories. Please try again.';
        setError(errorMessage);
        console.error('Dashboard: Error fetching stories:', result.error);
        // Still set empty array to prevent UI issues
        setStories([]);
      }
    } catch (err) {
      const errorMessage = 'Failed to load stories. Please try again.';
      setError(errorMessage);
      console.error('Dashboard: Unexpected error fetching stories:', err);
      // Still set empty array to prevent UI issues
      setStories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMenuAction = async (action, story) => {
    console.log(`${action} action for story:`, story);

    switch (action) {
      case 'edit':
        // TODO: Implement edit story functionality
        setSnackbarMessage('Edit functionality coming soon!');
        setSnackbarOpen(true);
        break;

      case 'share':
        // TODO: Implement share story functionality
        setSnackbarMessage('Share functionality coming soon!');
        setSnackbarOpen(true);
        break;

      case 'delete':
        if (window.confirm(`Are you sure you want to delete "${story.title}"?`)) {
          await handleDeleteStory(story.id);
        }
        break;

      default:
        break;
    }
  };

  const handleDeleteStory = async (storyId) => {
    try {
      const result = await StoryService.deleteStory(storyId);

      if (result.success) {
        setStories(stories.filter(story => story.id !== storyId));
        setSnackbarMessage('Story deleted successfully!');
        setSnackbarOpen(true);
      } else {
        setSnackbarMessage(`Failed to delete story: ${result.error}`);
        setSnackbarOpen(true);
      }
    } catch (error) {
      console.error('Error deleting story:', error);
      setSnackbarMessage('Failed to delete story. Please try again.');
      setSnackbarOpen(true);
    }
  };

  const handleStoryCreated = (newStory) => {
    console.log('Story created successfully, navigating to:', newStory.id);
    setStories([newStory, ...stories]);
    setSnackbarMessage('Story created successfully!');
    setSnackbarOpen(true);
    setCreateDialogOpen(false);

    // Navigate to the newly created story
    // Use setTimeout to ensure the story is fully created and indexed in the backend
    setTimeout(() => {
      navigate(`/stories/${newStory.id}`);
    }, 500);
  };

  return (
    <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3 } }}>
      {/* Simple Welcome Section */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 2,
            color: 'primary.main',
            fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' },
          }}
        >
          Welcome back!
        </Typography>
      </Box>

      {/* Stats Cards - Bento Grid Style */}
      <Box sx={{ mb: 5 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: 'primary.main' }}>
          Your Dashboard
        </Typography>
        <Grid container spacing={3}>
          {/* Total Stories - Large Card */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                background: 'linear-gradient(135deg, #280A32 0%, #CE7CDE 100%)',
                color: 'white',
                height: { xs: 'auto', md: 160 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 12px 32px rgba(40, 10, 50, 0.2)',
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 18px 40px rgba(40, 10, 50, 0.3)',
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '40%',
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.06)',
                  borderRadius: '50% 0 0 50%',
                  transform: 'translateX(20%)',
                }
              }}
            >
              <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5, zIndex: 1, fontSize: { xs: '2.5rem', md: '3rem' } }}>
                {stories.length}
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.95, fontWeight: 600, zIndex: 1, mb: 0.5 }}>
                {stories.length === 1 ? 'Story' : 'Stories'}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, zIndex: 1, fontWeight: 400 }}>
                Your storytelling collection
              </Typography>
            </Paper>
          </Grid>

          {/* Stats Grid */}
          <Grid item xs={12} md={6}>
            <Grid container spacing={3} sx={{ height: { xs: 'auto', md: 160 } }}>
              {/* Chapters */}
              <Grid item xs={6}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #CE7CDE 0%, #E8B3E8 100%)',
                    color: 'white',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 8px 24px rgba(206, 124, 222, 0.25)',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 32px rgba(206, 124, 222, 0.35)',
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: -15,
                      right: -15,
                      width: 40,
                      height: 40,
                      background: 'rgba(255, 255, 255, 0.12)',
                      borderRadius: '50%',
                    }
                  }}
                >
                  <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5, fontSize: { xs: '1.5rem', md: '2rem' } }}>
                    {stories.reduce((acc, story) => acc + (story.chapters?.items?.length || 0), 0)}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, opacity: 0.95 }}>
                    Chapters
                  </Typography>
                </Paper>
              </Grid>

              {/* Moments */}
              <Grid item xs={6}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #4F8EF7 0%, #7BA7F7 100%)',
                    color: 'white',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 8px 24px rgba(79, 142, 247, 0.25)',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 32px rgba(79, 142, 247, 0.35)',
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: -15,
                      right: -15,
                      width: 40,
                      height: 40,
                      background: 'rgba(255, 255, 255, 0.12)',
                      borderRadius: '50%',
                    }
                  }}
                >
                  <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5, fontSize: { xs: '1.5rem', md: '2rem' } }}>
                    {stories.reduce((acc, story) =>
                      acc + (story.chapters?.items?.reduce((chapterAcc, chapter) =>
                        chapterAcc + (chapter.moments?.items?.length || 0), 0) || 0), 0)}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, opacity: 0.95 }}>
                    Moments
                  </Typography>
                </Paper>
              </Grid>

              {/* Collaborators */}
              <Grid item xs={12}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 3,
                    backgroundColor: 'white',
                    border: '1px solid #F1F5F9',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 6px 20px rgba(40, 10, 50, 0.06)',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 10px 28px rgba(40, 10, 50, 0.1)',
                      borderColor: '#E2E8F0',
                    }
                  }}
                >
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main', mb: 0.25 }}>
                      {stories.reduce((acc, story) => acc + (story.storyUsers?.items?.length || 1), 0)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Collaborators
                    </Typography>
                  </Box>
                  <Box sx={{
                    p: 1.5,
                    borderRadius: '50%',
                    backgroundColor: '#F8FAFC',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <PeopleIcon sx={{ fontSize: 24, color: 'primary.main', opacity: 0.8 }} />
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>

      {/* Stories Section */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'center' },
        mb: 4,
        flexDirection: { xs: 'column', sm: 'row' },
        gap: { xs: 2, sm: 0 }
      }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}>
            Your Stories
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {stories.length === 0 ? 'Start your storytelling journey' : `${stories.length} ${stories.length === 1 ? 'story' : 'stories'} in your collection`}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setCreateDialogOpen(true)}
          sx={{
            borderRadius: 3,
            textTransform: 'none',
            fontWeight: 600,
            px: { xs: 3, sm: 4 },
            py: 1.5,
            width: { xs: '100%', sm: 'auto' },
            boxShadow: '0 4px 20px rgba(40, 10, 50, 0.2)',
            '&:hover': {
              boxShadow: '0 6px 25px rgba(40, 10, 50, 0.3)',
              transform: 'translateY(-1px)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          Create Story
        </Button>
      </Box>

      {/* Stories Grid */}
      <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: 6 }}>
        {loading ? (
          // Loading Skeletons
          Array.from({ length: 6 }).map((_, index) => (
            <Grid item xs={12} sm={6} lg={4} xl={3} key={index}>
              <StoryCardSkeleton />
            </Grid>
          ))
        ) : stories.length === 0 ? (
          // Empty State
          <Grid item xs={12}>
            <Paper
              elevation={0}
              sx={{
                p: 6,
                textAlign: 'center',
                borderRadius: 4,
                border: '2px dashed #E2E8F0',
                backgroundColor: '#FAFBFC',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(135deg, rgba(40, 10, 50, 0.02) 0%, rgba(206, 124, 222, 0.02) 100%)',
                  pointerEvents: 'none',
                }
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, color: 'primary.main', zIndex: 1, position: 'relative' }}>
                No stories yet
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, zIndex: 1, position: 'relative', fontSize: '1rem' }}>
                Start your storytelling journey by creating your first story
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setCreateDialogOpen(true)}
                sx={{
                  borderRadius: 3,
                  textTransform: 'none',
                  fontWeight: 700,
                  px: 4,
                  py: 1.5,
                  background: 'linear-gradient(135deg, #280A32 0%, #CE7CDE 100%)',
                  boxShadow: '0 8px 24px rgba(40, 10, 50, 0.2)',
                  zIndex: 1,
                  position: 'relative',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #CE7CDE 0%, #280A32 100%)',
                    boxShadow: '0 12px 32px rgba(40, 10, 50, 0.3)',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease-in-out',
                }}
              >
                Create Your First Story
              </Button>
            </Paper>
          </Grid>
        ) : (
          // Actual Stories
          stories.map((story) => (
            <Grid item xs={12} sm={6} lg={4} xl={3} key={story.id}>
              <StoryCard story={story} onMenuAction={handleMenuAction} navigate={navigate} />
            </Grid>
          ))
        )}
      </Grid>

      {/* Floating Action Button */}
      {/* Error Display */}
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {/* Floating Action Button */}
      <Fab
        color="primary"
        aria-label="add story"
        onClick={() => setCreateDialogOpen(true)}
        sx={{
          position: 'fixed',
          bottom: { xs: 16, sm: 24 },
          right: { xs: 16, sm: 24 },
          width: { xs: 56, sm: 64 },
          height: { xs: 56, sm: 64 },
          backgroundColor: 'primary.main',
          boxShadow: '0 8px 32px rgba(40, 10, 50, 0.3)',
          display: { xs: stories.length === 0 ? 'none' : 'flex', sm: 'flex' },
          '&:hover': {
            backgroundColor: 'secondary.main',
            color: 'primary.main',
            transform: 'scale(1.1)',
            boxShadow: '0 12px 40px rgba(40, 10, 50, 0.4)',
          },
          transition: 'all 0.3s ease',
        }}
      >
        <AddIcon sx={{ fontSize: { xs: 28, sm: 32 } }} />
      </Fab>

      {/* Success/Error Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarMessage.includes('success') ? 'success' : 'info'}
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* Create Story Dialog */}
      <CreateStoryDialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        onStoryCreated={handleStoryCreated}
      />
    </Container>
  );
}