import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  IconButton,
  Grid,
  Paper,
  Chip,
  Menu,
  MenuItem,
  Skeleton,
  Alert,
  Fab,
  Collapse,
  Breadcrumbs,
  Link,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Share as ShareIcon,
  Add as AddIcon,
  ExpandLess,
  ExpandMore,
  MoreVert as MoreVertIcon,
  Lock as LockIcon,
  LockOpen as LockOpenIcon,
  Schedule as ScheduleIcon,
  People as PeopleIcon,
  Folder as FolderIcon,
  PhotoLibrary as PhotoLibraryIcon,
  ContentCopy as ContentCopyIcon,
  Check as CheckIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  DragIndicator as DragIcon,
} from '@mui/icons-material';
import { StoryService } from '../services/storyService';
import CreateChapterDialog from '../components/dialogs/CreateChapterDialog';
import CreateMomentDialog from '../components/dialogs/CreateMomentDialog';
import EditStoryDialog from '../components/dialogs/EditStoryDialog';
import ShareStoryDialog from '../components/dialogs/ShareStoryDialog';
import ChapterTemplateDialog from '../components/dialogs/ChapterTemplateDialog';
import ViewMomentDialog from '../components/dialogs/ViewMomentDialog';
import MemberAvatars from '../components/MemberAvatars';

function SortableChapterSection({ chapter, onMomentAdded, story }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: chapter.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <ChapterSection
        chapter={chapter}
        onMomentAdded={onMomentAdded}
        story={story}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  );
}

function SortableMomentCard({ moment, viewMode, onClick }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: moment.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <MomentCard moment={moment} viewMode={viewMode} dragHandleProps={{ ...attributes, ...listeners }} onClick={onClick} />
    </div>
  );
}

function MomentCard({ moment, viewMode, dragHandleProps, onClick }) {
  if (viewMode === 'grid') {
    return (
      <Card
        onClick={() => onClick && onClick(moment)}
        sx={{
          borderRadius: 2,
          border: '1px solid #E2E8F0',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 20px rgba(0,0,0,0.1)'
          }
        }}>
        <Box sx={{ position: 'relative' }}>
          {moment.imageUrl && (
            <CardMedia
              component="img"
              height="140"
              image={moment.imageUrl}
              alt={moment.title}
            />
          )}
          <IconButton
            size="small"
            {...dragHandleProps}
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              cursor: 'grab',
              '&:active': { cursor: 'grabbing' },
              '&:hover': { backgroundColor: 'rgba(255, 255, 255, 1)' },
            }}
          >
            <DragIcon />
          </IconButton>
        </Box>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            {moment.title}
          </Typography>
          {moment.description && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {moment.description}
            </Typography>
          )}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ScheduleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {new Date(moment.timestamp || moment.createdAt).toLocaleDateString()}
            </Typography>
          </Box>
          {moment.taggedUserIds?.length > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
              <PeopleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {moment.taggedUserIds.length} people tagged
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      onClick={() => onClick && onClick(moment)}
      sx={{
        borderRadius: 2,
        border: '1px solid #E2E8F0',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        '&:hover': {
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          transform: 'translateX(4px)',
        }
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' } }}>
        {moment.imageUrl && (
          <CardMedia
            component="img"
            sx={{
              width: { xs: '100%', sm: 200 },
              height: { xs: 160, sm: 'auto' },
              objectFit: 'cover',
            }}
            image={moment.imageUrl}
            alt={moment.title}
          />
        )}
        <CardContent sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <IconButton size="small" {...dragHandleProps} sx={{ cursor: 'grab', '&:active': { cursor: 'grabbing' } }}>
              <DragIcon />
            </IconButton>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {moment.title}
            </Typography>
          </Box>
          {moment.description && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {moment.description}
            </Typography>
          )}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ScheduleIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                {new Date(moment.timestamp || moment.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </Typography>
            </Box>
            {moment.taggedUserIds?.length > 0 && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PeopleIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  {moment.taggedUserIds.length} people tagged
                </Typography>
              </Box>
            )}
          </Box>
        </CardContent>
      </Box>
    </Card>
  );
}

function ChapterSection({ chapter, onMomentAdded, story, dragHandleProps }) {
  const [expanded, setExpanded] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);
  const [momentDialogOpen, setMomentDialogOpen] = useState(false);
  const [viewMomentDialogOpen, setViewMomentDialogOpen] = useState(false);
  const [selectedMoment, setSelectedMoment] = useState(null);
  const [viewMode, setViewMode] = useState(() => {
    const saved = localStorage.getItem('moments-view-mode');
    return saved || 'grid';
  });
  const [moments, setMoments] = useState(chapter.moments?.items || []);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleMenuOpen = (event) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDeleteChapter = async () => {
    if (window.confirm(`Delete chapter "${chapter.title}"? This will also delete all moments.`)) {
      try {
        const result = await StoryService.deleteChapter(chapter.id);
        if (result.success) {
          // Reload the page to refresh the story data
          window.location.reload();
        } else {
          alert('Failed to delete chapter: ' + (result.error || 'Unknown error'));
        }
      } catch (err) {
        console.error('Error deleting chapter:', err);
        alert('Failed to delete chapter. Please try again.');
      }
    }
    handleMenuClose();
  };

  const handleMomentCreated = (newMoment) => {
    onMomentAdded(chapter.id, newMoment);
    setMomentDialogOpen(false);
  };

  const handleMomentDragEnd = (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = moments.findIndex(m => m.id === active.id);
    const newIndex = moments.findIndex(m => m.id === over.id);

    const reorderedMoments = arrayMove(moments, oldIndex, newIndex).map((m, index) => ({
      ...m,
      order: index + 1,
    }));

    setMoments(reorderedMoments);
  };

  const handleViewMoment = (moment) => {
    setSelectedMoment(moment);
    setViewMomentDialogOpen(true);
  };

  return (
    <Card sx={{ mb: 3, borderRadius: 3, overflow: 'hidden', border: '1px solid #E2E8F0' }}>
      {chapter.imageUrl && (
        <Box
          sx={{
            position: 'relative',
            height: 200,
            backgroundImage: `url(${chapter.imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            cursor: 'pointer',
          }}
          onClick={() => setExpanded(!expanded)}
        >
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(to top, rgba(40, 10, 50, 0.9) 0%, rgba(40, 10, 50, 0.6) 50%, transparent 100%)',
              p: 2,
            }}
          >
            <Typography variant="h5" sx={{ color: '#FFFFFF', fontWeight: 700 }}>
              Chapter {chapter.order}: {chapter.title}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
              <Chip
                icon={<PhotoLibraryIcon />}
                label={`${moments.length} moments`}
                size="small"
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  color: '#FFFFFF',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  '& .MuiChip-icon': {
                    color: '#FFFFFF',
                  },
                }}
              />
            </Box>
          </Box>
          <IconButton
            size="small"
            onClick={handleMenuOpen}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
              backdropFilter: 'blur(10px)',
              color: '#FFFFFF',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.4)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
              },
            }}
          >
            <MoreVertIcon />
          </IconButton>
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Button
              size="small"
              variant="contained"
              startIcon={<AddIcon />}
              onClick={(e) => {
                e.stopPropagation();
                setMomentDialogOpen(true);
              }}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                backgroundColor: '#CE7CDE',
                backdropFilter: 'blur(10px)',
                '&:hover': {
                  backgroundColor: '#E8B3E8',
                },
              }}
            >
              Add Moment
            </Button>
          </Box>
        </Box>
      )}
      {!chapter.imageUrl && (
        <Box
          sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'background.paper',
            borderBottom: expanded ? '1px solid #E2E8F0' : 'none',
            cursor: 'pointer',
          }}
          onClick={() => setExpanded(!expanded)}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              size="small"
              {...dragHandleProps}
              sx={{
                cursor: 'grab',
                '&:active': { cursor: 'grabbing' },
                color: 'text.secondary',
              }}
            >
              <DragIcon />
            </IconButton>
            {expanded ? <ExpandLess /> : <ExpandMore />}
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Chapter {chapter.order}: {chapter.title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
                <Chip
                  icon={<PhotoLibraryIcon />}
                  label={`${moments.length} moments`}
                  size="small"
                  variant="outlined"
                />
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
              size="small"
              variant="contained"
              startIcon={<AddIcon />}
              onClick={(e) => {
                e.stopPropagation();
                setMomentDialogOpen(true);
              }}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
              }}
            >
              Add Moment
            </Button>
            <IconButton size="small" onClick={handleMenuOpen}>
              <MoreVertIcon />
            </IconButton>
          </Box>
        </Box>
      )}

      <Collapse in={expanded}>
        <CardContent>
          {moments.length === 0 ? (
            <Paper
              sx={{
                p: 4,
                textAlign: 'center',
                backgroundColor: 'background.default',
                border: '2px dashed #E2E8F0',
                borderRadius: 2,
              }}
            >
              <PhotoLibraryIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                No moments in this chapter yet
              </Typography>
              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={() => setMomentDialogOpen(true)}
                sx={{ borderRadius: 2, textTransform: 'none' }}
              >
                Add First Moment
              </Button>
            </Paper>
          ) : (
            <>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                <Paper sx={{ display: 'inline-flex', p: 0.5 }}>
                  <IconButton
                    size="small"
                    onClick={() => {
                      setViewMode('grid');
                      localStorage.setItem('moments-view-mode', 'grid');
                    }}
                    sx={{
                      color: viewMode === 'grid' ? '#CE7CDE' : 'text.secondary',
                      backgroundColor: viewMode === 'grid' ? 'rgba(206, 124, 222, 0.1)' : 'transparent',
                    }}
                  >
                    <GridViewIcon />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => {
                      setViewMode('list');
                      localStorage.setItem('moments-view-mode', 'list');
                    }}
                    sx={{
                      color: viewMode === 'list' ? '#CE7CDE' : 'text.secondary',
                      backgroundColor: viewMode === 'list' ? 'rgba(206, 124, 222, 0.1)' : 'transparent',
                    }}
                  >
                    <ListViewIcon />
                  </IconButton>
                </Paper>
              </Box>

              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleMomentDragEnd}
              >
                <SortableContext
                  items={moments.map(m => m.id)}
                  strategy={viewMode === 'grid' ? verticalListSortingStrategy : verticalListSortingStrategy}
                >
                  {viewMode === 'grid' ? (
                    <Grid container spacing={2}>
                      {moments.map((moment) => (
                        <Grid item xs={12} sm={6} md={4} key={moment.id}>
                          <SortableMomentCard moment={moment} viewMode={viewMode} onClick={handleViewMoment} />
                        </Grid>
                      ))}
                    </Grid>
                  ) : (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {moments.map((moment) => (
                        <SortableMomentCard key={moment.id} moment={moment} viewMode={viewMode} onClick={handleViewMoment} />
                      ))}
                    </Box>
                  )}
                </SortableContext>
              </DndContext>
            </>
          )}
        </CardContent>
      </Collapse>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>
          <EditIcon sx={{ mr: 2 }} /> Edit Chapter
        </MenuItem>
        <MenuItem onClick={handleDeleteChapter} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 2 }} /> Delete Chapter
        </MenuItem>
      </Menu>

      <CreateMomentDialog
        open={momentDialogOpen}
        onClose={() => setMomentDialogOpen(false)}
        chapterId={chapter.id}
        onMomentCreated={handleMomentCreated}
        storyMembers={story?.users?.items || []}
      />

      <ViewMomentDialog
        open={viewMomentDialogOpen}
        onClose={() => {
          setViewMomentDialogOpen(false);
          setSelectedMoment(null);
        }}
        moment={selectedMoment}
        storyMembers={story?.members?.items || []}
      />
    </Card>
  );
}

export default function StoryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [chapterDialogOpen, setChapterDialogOpen] = useState(false);
  const [templateDialogOpen, setTemplateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    fetchStoryDetails();
  }, [id]);

  const fetchStoryDetails = async (showLoading = true) => {
    if (showLoading) {
      setLoading(true);
    }
    setError('');

    try {
      const result = await StoryService.getStoryById(id);

      if (result.success) {
        setStory(result.story);
      } else {
        setError(result.error || 'Failed to load story details');
      }
    } catch (err) {
      console.error('Error fetching story:', err);
      setError('Failed to load story. Please try again.');
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  const handleChapterCreated = async (newChapter) => {
    console.log('Chapter created callback triggered:', newChapter);

    // Close dialog first
    setChapterDialogOpen(false);

    // Small delay to ensure GraphQL propagation
    await new Promise(resolve => setTimeout(resolve, 500));

    // Refetch the entire story to ensure data consistency (without showing loading skeleton)
    console.log('Refetching story details...');
    await fetchStoryDetails(false); // Don't show loading state during refetch
    console.log('Story refetch complete');
  };

  const handleChaptersCreatedFromTemplate = (newChapters) => {
    const updatedStory = {
      ...story,
      chapters: {
        ...story.chapters,
        items: [...(story.chapters?.items || []), ...newChapters].sort((a, b) => a.order - b.order)
      }
    };
    setStory(updatedStory);
    setTemplateDialogOpen(false);
  };

  const handleMomentAdded = async (chapterId, newMoment) => {
    // Refetch the entire story to ensure data consistency (without showing loading skeleton)
    await fetchStoryDetails(false);
  };

  const handleStoryUpdated = async (updatedStory) => {
    // Refresh the full story data to ensure all fields are updated
    await fetchStoryDetails();
    // Close dialog after data is fetched
    setEditDialogOpen(false);
  };

  const handleCopyInviteCode = () => {
    navigator.clipboard.writeText(story.inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDeleteStory = async () => {
    if (window.confirm(`Are you sure you want to delete "${story.title}"? This action cannot be undone.`)) {
      const result = await StoryService.deleteStory(story.id);
      if (result.success) {
        navigate('/');
      } else {
        setError(result.error || 'Failed to delete story');
      }
    }
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const chapters = story.chapters.items;
    const oldIndex = chapters.findIndex(ch => ch.id === active.id);
    const newIndex = chapters.findIndex(ch => ch.id === over.id);

    const reorderedChapters = arrayMove(chapters, oldIndex, newIndex).map((ch, index) => ({
      ...ch,
      order: index + 1,
    }));

    setStory({
      ...story,
      chapters: {
        ...story.chapters,
        items: reorderedChapters,
      },
    });

    await StoryService.reorderChapters(story.id, reorderedChapters);
  };

  if (loading) {
    return (
      <Container maxWidth="xl">
        <Box sx={{ py: 4 }}>
          <Skeleton variant="text" height={40} width={200} />
          <Skeleton variant="rectangular" height={200} sx={{ mt: 2, borderRadius: 3 }} />
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {[1, 2, 3].map((i) => (
              <Grid item xs={12} key={i}>
                <Skeleton variant="rectangular" height={150} sx={{ borderRadius: 3 }} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    );
  }

  if (error && !story) {
    return (
      <Container maxWidth="xl">
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/')}
          >
            Back to Dashboard
          </Button>
        </Box>
      </Container>
    );
  }

  const chapters = story?.chapters?.items || [];
  const totalMoments = chapters.reduce((acc, chapter) =>
    acc + (chapter.moments?.items?.length || 0), 0);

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
        <Typography color="text.primary">{story?.title}</Typography>
      </Breadcrumbs>

      {/* Story Header */}
      <Paper sx={{ p: 4, mb: 4, borderRadius: 3, position: 'relative', overflow: 'hidden' }}>
        {/* Background Image/Gradient */}
        {story?.imageUrl ? (
          <Box sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url(${story.imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.15,
            zIndex: 0,
          }} />
        ) : (
          <Box sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '40%',
            height: '100%',
            background: 'linear-gradient(135deg, rgba(206, 124, 222, 0.1), rgba(40, 10, 50, 0.05))',
            borderRadius: '0 0 0 100%',
            zIndex: 0,
          }} />
        )}

        <Grid container spacing={4} alignItems="center" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  color: 'primary.main',
                  fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' }
                }}
              >
                {story?.title}
              </Typography>
              {story?.locked ? (
                <Chip icon={<LockIcon />} label="Private" color="error" />
              ) : (
                <Chip icon={<LockOpenIcon />} label="Public" color="success" />
              )}
            </Box>


            <Box sx={{ display: 'flex', gap: { xs: 2, sm: 3 }, mb: 3, flexWrap: 'wrap' }}>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '1.5rem', md: '2rem' } }}>
                  {chapters.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">Chapters</Typography>
              </Box>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'secondary.main', fontSize: { xs: '1.5rem', md: '2rem' } }}>
                  {totalMoments}
                </Typography>
                <Typography variant="body2" color="text.secondary">Moments</Typography>
              </Box>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'info.main', fontSize: { xs: '1.5rem', md: '2rem' } }}>
                  {(story?.users?.items?.length || 0) + 1}
                </Typography>
                <Typography variant="body2" color="text.secondary">Contributors</Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                Members:
              </Typography>
              <MemberAvatars users={story?.users?.items || []} maxVisible={5} size={44} />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Paper sx={{ px: 2, py: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Invite Code:
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {story?.inviteCode}
                </Typography>
                <IconButton
                  size="small"
                  onClick={handleCopyInviteCode}
                  sx={{ ml: 1 }}
                >
                  {copied ? <CheckIcon color="success" /> : <ContentCopyIcon />}
                </IconButton>
              </Paper>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Button
                fullWidth
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setChapterDialogOpen(true)}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
                }}
              >
                Add Chapter
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<FolderIcon />}
                onClick={() => setTemplateDialogOpen(true)}
                sx={{ py: 1.5, borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
              >
                Use Template
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<EditIcon />}
                onClick={() => setEditDialogOpen(true)}
                sx={{ py: 1.5, borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
              >
                Edit Story
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<ShareIcon />}
                onClick={() => setShareDialogOpen(true)}
                sx={{ py: 1.5, borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
              >
                Share Story
              </Button>
              <Button
                fullWidth
                variant="outlined"
                color="error"
                startIcon={<DeleteIcon />}
                onClick={handleDeleteStory}
                sx={{ py: 1.5, borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
              >
                Delete Story
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Chapters Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          Chapters & Moments
        </Typography>

        {chapters.length === 0 ? (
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
              No chapters yet
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Start building your story by adding chapters
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setChapterDialogOpen(true)}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                px: 4,
                py: 1.5,
              }}
            >
              Create First Chapter
            </Button>
          </Paper>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={chapters.map(ch => ch.id)}
              strategy={verticalListSortingStrategy}
            >
              <Box>
                {chapters
                  .sort((a, b) => a.order - b.order)
                  .map((chapter) => (
                    <SortableChapterSection
                      key={chapter.id}
                      chapter={chapter}
                      onMomentAdded={handleMomentAdded}
                      story={story}
                    />
                  ))}
              </Box>
            </SortableContext>
          </DndContext>
        )}
      </Box>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        onClick={() => setChapterDialogOpen(true)}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
        }}
      >
        <AddIcon />
      </Fab>

      {/* Dialogs */}
      <CreateChapterDialog
        open={chapterDialogOpen}
        onClose={() => setChapterDialogOpen(false)}
        storyId={story?.id}
        currentChapterCount={chapters.length}
        onChapterCreated={handleChapterCreated}
      />

      <ChapterTemplateDialog
        open={templateDialogOpen}
        onClose={() => setTemplateDialogOpen(false)}
        storyId={story?.id}
        currentChapterCount={chapters.length}
        onChaptersCreated={handleChaptersCreatedFromTemplate}
      />

      {story && (
        <>
          <EditStoryDialog
            open={editDialogOpen}
            onClose={() => setEditDialogOpen(false)}
            story={story}
            onStoryUpdated={handleStoryUpdated}
          />

          <ShareStoryDialog
            open={shareDialogOpen}
            onClose={() => setShareDialogOpen(false)}
            story={story}
          />
        </>
      )}
    </Container>
  );
}