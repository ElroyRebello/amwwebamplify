import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Skeleton,
  Alert,
  Fab,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem as SelectMenuItem,
  Breadcrumbs,
  Link,
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Sort as SortIcon,
  GridView as ViewGridIcon,
  ViewList as ViewListIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Share as ShareIcon,
  Visibility as VisibilityIcon,
  Lock as LockIcon,
  LockOpen as LockOpenIcon,
  Schedule as ScheduleIcon,
  People as PeopleIcon,
  Folder as FolderIcon,
} from '@mui/icons-material';
import { StoryService } from '../services/storyService';
import CreateStoryDialog from '../components/dialogs/CreateStoryDialog';
import { StoryCardImage } from '../components/common/UltraSmartImage';
import AmplifyDiagnostic from '../utils/amplifyDiagnostic';

function StoryGridCard({ story, onMenuAction, navigate }) {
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

  const chapters = story.chapters?.items || [];
  const totalMoments = chapters.reduce((acc, chapter) =>
    acc + (chapter.moments?.items?.length || 0), 0);

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        overflow: 'hidden',
        transition: 'all 0.3s ease-in-out',
        cursor: 'pointer',
        border: '1px solid #E2E8F0',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 32px rgba(40, 10, 50, 0.15)',
        },
      }}
      onClick={() => navigate(`/stories/${story.id}`)}
    >
      <Box sx={{ position: 'relative' }}>
        <StoryCardImage
          src={story.imageUrl}
          alt={story.title}
          sx={{
            height: 160,
            objectFit: 'cover',
            background: 'linear-gradient(135deg, #280A32 0%, #CE7CDE 100%)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            display: 'flex',
            gap: 1,
            alignItems: 'center',
          }}
        >
          <Chip
            icon={story.locked ? <LockIcon /> : <LockOpenIcon />}
            label={story.locked ? 'Private' : 'Public'}
            size="small"
            color={story.locked ? 'error' : 'success'}
            sx={{ backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
          />
          <IconButton
            size="small"
            onClick={handleMenuOpen}
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 1)',
              },
            }}
          >
            <MoreVertIcon />
          </IconButton>
        </Box>
      </Box>

      <CardContent sx={{ flex: 1, p: 3 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {story.title}
        </Typography>

        {story.description && (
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
            {story.description}
          </Typography>
        )}

        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
              {chapters.length}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Chapters
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: 'secondary.main' }}>
              {totalMoments}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Moments
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: 'info.main' }}>
              {story.storyUsers?.items?.length || 1}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              People
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Updated {new Date(story.updatedAt).toLocaleDateString()}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
            {story.inviteCode}
          </Typography>
        </Box>
      </CardContent>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem onClick={() => handleMenuClick('view')}>
          <VisibilityIcon sx={{ mr: 2 }} /> View Story
        </MenuItem>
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

export default function Stories() {
  const navigate = useNavigate();
  const [stories, setStories] = useState([]);
  const [filteredStories, setFilteredStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('updated');
  const [filterBy, setFilterBy] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    AmplifyDiagnostic.runDiagnostic();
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

  useEffect(() => {
    filterAndSortStories();
  }, [stories, searchTerm, sortBy, filterBy]);

  const fetchStories = async () => {
    setLoading(true);
    setError('');

    try {
      console.log('Stories: Fetching stories...');
      const result = await StoryService.getUserStories();
      console.log('Stories: Stories result:', result);

      if (result.success) {
        // Ensure stories is always an array
        const storiesArray = Array.isArray(result.stories) ? result.stories : [];
        setStories(storiesArray);
        console.log('Stories: Successfully loaded', storiesArray.length, 'stories');

        // Debug: Log imageUrl for each story
        storiesArray.forEach((story, index) => {
          console.log(`Story ${index}:`, {
            id: story.id,
            title: story.title,
            imageUrl: story.imageUrl,
            hasImage: !!story.imageUrl
          });
        });
      } else {
        const errorMessage = result.error || 'Failed to load stories';
        setError(errorMessage);
        console.error('Stories: Error fetching stories:', result.error);
        // Still set empty array to prevent UI issues
        setStories([]);
      }
    } catch (err) {
      const errorMessage = 'Failed to load stories. Please try again.';
      setError(errorMessage);
      console.error('Stories: Unexpected error fetching stories:', err);
      // Still set empty array to prevent UI issues
      setStories([]);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortStories = () => {
    let filtered = [...stories];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(story =>
        story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        story.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        story.inviteCode.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Privacy filter
    if (filterBy !== 'all') {
      filtered = filtered.filter(story => {
        if (filterBy === 'private') return story.locked;
        if (filterBy === 'public') return !story.locked;
        return true;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'created':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'updated':
          return new Date(b.updatedAt) - new Date(a.updatedAt);
        case 'chapters':
          return (b.chapters?.items?.length || 0) - (a.chapters?.items?.length || 0);
        default:
          return 0;
      }
    });

    setFilteredStories(filtered);
  };

  const handleMenuAction = async (action, story) => {
    switch (action) {
      case 'view':
        navigate(`/stories/${story.id}`);
        break;
      case 'edit':
        console.log('Edit story:', story);
        break;
      case 'share':
        console.log('Share story:', story);
        break;
      case 'delete':
        if (window.confirm(`Are you sure you want to delete "${story.title}"?`)) {
          const result = await StoryService.deleteStory(story.id);
          if (result.success) {
            setStories(stories.filter(s => s.id !== story.id));
          }
        }
        break;
    }
  };

  const handleStoryCreated = (newStory) => {
    console.log('Story created successfully, navigating to:', newStory.id);
    setStories([newStory, ...stories]);
    setCreateDialogOpen(false);

    // Navigate to the newly created story
    // Use setTimeout to ensure the story is fully created and indexed in the backend
    setTimeout(() => {
      navigate(`/stories/${newStory.id}`);
    }, 500);
  };

  if (loading) {
    return (
      <Container maxWidth="xl">
        <Box sx={{ py: 4 }}>
          <Skeleton variant="text" height={60} width={300} sx={{ mb: 3 }} />
          <Grid container spacing={3}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 3 }} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl">
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          component="button"
          variant="body1"
          onClick={() => navigate('/')}
          sx={{
            textDecoration: 'none',
            color: 'text.secondary',
            '&:hover': { color: 'primary.main' }
          }}
        >
          Dashboard
        </Link>
        <Typography color="text.primary">My Stories</Typography>
      </Breadcrumbs>

      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}>
              My Stories
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage and organize all your stories in one place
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
              px: 4,
              py: 1.5,
              background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
            }}
          >
            New Story
          </Button>
        </Box>

        {/* Search and Filters */}
        <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #E2E8F0' }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search stories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Filter</InputLabel>
                <Select
                  value={filterBy}
                  label="Filter"
                  onChange={(e) => setFilterBy(e.target.value)}
                  sx={{ borderRadius: 2 }}
                >
                  <SelectMenuItem value="all">All Stories</SelectMenuItem>
                  <SelectMenuItem value="private">Private</SelectMenuItem>
                  <SelectMenuItem value="public">Public</SelectMenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Sort by</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort by"
                  onChange={(e) => setSortBy(e.target.value)}
                  sx={{ borderRadius: 2 }}
                >
                  <SelectMenuItem value="updated">Last Updated</SelectMenuItem>
                  <SelectMenuItem value="created">Date Created</SelectMenuItem>
                  <SelectMenuItem value="title">Title</SelectMenuItem>
                  <SelectMenuItem value="chapters">Chapters</SelectMenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                <IconButton
                  onClick={() => setViewMode('grid')}
                  color={viewMode === 'grid' ? 'primary' : 'default'}
                >
                  <ViewGridIcon />
                </IconButton>
                <IconButton
                  onClick={() => setViewMode('list')}
                  color={viewMode === 'list' ? 'primary' : 'default'}
                >
                  <ViewListIcon />
                </IconButton>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      {/* Stories Grid */}
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {filteredStories.length === 0 && !loading ? (
        <Paper
          sx={{
            p: 6,
            textAlign: 'center',
            borderRadius: 3,
            border: '2px dashed #E2E8F0',
          }}
        >
          <FolderIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            {searchTerm || filterBy !== 'all' ? 'No stories match your filters' : 'No stories yet'}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {searchTerm || filterBy !== 'all'
              ? 'Try adjusting your search or filter criteria'
              : 'Start your storytelling journey by creating your first story'
            }
          </Typography>
          {!searchTerm && filterBy === 'all' && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setCreateDialogOpen(true)}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                px: 4,
                py: 1.5,
              }}
            >
              Create Your First Story
            </Button>
          )}
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {filteredStories.map((story) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={story.id}>
              <StoryGridCard
                story={story}
                onMenuAction={handleMenuAction}
                navigate={navigate}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Floating Action Button */}
      <Fab
        color="primary"
        onClick={() => setCreateDialogOpen(true)}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
        }}
      >
        <AddIcon />
      </Fab>

      {/* Create Story Dialog */}
      <CreateStoryDialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        onStoryCreated={handleStoryCreated}
      />
    </Container>
  );
}