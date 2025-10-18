import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Button,
  Chip,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Skeleton,
  Fab,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  DragIndicator as DragIcon,
  MoreVert as MoreVertIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Reorder as ReorderIcon,
  ViewModule as ViewModuleIcon,
  MenuBook as MenuBookIcon,
  PhotoLibrary as PhotoLibraryIcon,
  Schedule as ScheduleIcon,
  AutoStories as TemplateIcon,
} from '@mui/icons-material';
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
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { StoryService } from '../../services/storyService';
import CreateChapterDialog from '../dialogs/CreateChapterDialog';
import ChapterTemplateDialog from '../dialogs/ChapterTemplateDialog';
import ImageUpload from '../common/ImageUpload';

export default function ChapterManager({
  storyId,
  chapters = [],
  loading = false,
  onChaptersChange,
  readonly = false
}) {
  const [localChapters, setLocalChapters] = useState([]);
  const [reorderMode, setReorderMode] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [templateDialogOpen, setTemplateDialogOpen] = useState(false);
  const [editingChapter, setEditingChapter] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');

  // Drag and drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Sync chapters with parent
  useEffect(() => {
    const sortedChapters = [...chapters].sort((a, b) => (a.order || 0) - (b.order || 0));
    setLocalChapters(sortedChapters);
  }, [chapters]);

  const handleDragEnd = useCallback(async (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = localChapters.findIndex(chapter => chapter.id === active.id);
    const newIndex = localChapters.findIndex(chapter => chapter.id === over.id);

    const reorderedChapters = arrayMove(localChapters, oldIndex, newIndex);

    // Update order values
    const updatedChapters = reorderedChapters.map((chapter, index) => ({
      ...chapter,
      order: index + 1,
    }));

    setLocalChapters(updatedChapters);
    setUpdating(true);
    setError('');

    try {
      // Update all chapters with new order
      const updatePromises = updatedChapters.map(chapter =>
        StoryService.updateChapter(chapter.id, { order: chapter.order })
      );

      await Promise.all(updatePromises);
      onChaptersChange?.(updatedChapters);
    } catch (error) {
      console.error('Failed to reorder chapters:', error);
      setError('Failed to save chapter order');
      // Revert to original order on error
      setLocalChapters([...chapters].sort((a, b) => (a.order || 0) - (b.order || 0)));
    } finally {
      setUpdating(false);
    }
  }, [localChapters, chapters, onChaptersChange]);

  const handleMenuOpen = (event, chapter) => {
    setMenuAnchor(event.currentTarget);
    setSelectedChapter(chapter);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedChapter(null);
  };

  const handleEditChapter = () => {
    setEditingChapter(selectedChapter);
    setEditDialogOpen(true);
    handleMenuClose();
  };

  const handleDeleteChapter = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const handleChapterCreated = (newChapter) => {
    const updatedChapters = [...localChapters, newChapter].sort((a, b) => (a.order || 0) - (b.order || 0));
    setLocalChapters(updatedChapters);
    onChaptersChange?.(updatedChapters);
  };

  const handleChapterUpdated = async (updates) => {
    setUpdating(true);
    setError('');

    try {
      const result = await StoryService.updateChapter(editingChapter.id, updates);
      if (result.success) {
        const updatedChapters = localChapters.map(chapter =>
          chapter.id === editingChapter.id ? result.chapter : chapter
        );
        setLocalChapters(updatedChapters);
        onChaptersChange?.(updatedChapters);
        setEditDialogOpen(false);
        setEditingChapter(null);
      } else {
        setError(result.error || 'Failed to update chapter');
      }
    } catch (error) {
      console.error('Failed to update chapter:', error);
      setError('Failed to update chapter');
    } finally {
      setUpdating(false);
    }
  };

  const handleChapterDeleted = async () => {
    setUpdating(true);
    setError('');

    try {
      const result = await StoryService.deleteChapter(selectedChapter.id);
      if (result.success) {
        const updatedChapters = localChapters.filter(chapter => chapter.id !== selectedChapter.id);
        setLocalChapters(updatedChapters);
        onChaptersChange?.(updatedChapters);
        setDeleteDialogOpen(false);
      } else {
        setError(result.error || 'Failed to delete chapter');
      }
    } catch (error) {
      console.error('Failed to delete chapter:', error);
      setError('Failed to delete chapter');
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Loading skeleton
  if (loading) {
    return (
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Chapters
          </Typography>
          <Skeleton variant="rectangular" width={120} height={36} />
        </Box>
        <Grid container spacing={3}>
          {Array.from({ length: 3 }).map((_, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card elevation={0} sx={{ borderRadius: 3 }}>
                <Skeleton variant="rectangular" height={160} />
                <CardContent>
                  <Skeleton variant="text" height={24} width="80%" />
                  <Skeleton variant="text" height={16} width="60%" sx={{ mt: 1 }} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <MenuBookIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Chapters
          </Typography>
          <Badge badgeContent={localChapters.length} color="primary" />
        </Box>

        {!readonly && (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title={reorderMode ? 'Exit Reorder Mode' : 'Reorder Chapters'}>
              <Button
                variant={reorderMode ? 'contained' : 'outlined'}
                startIcon={<ReorderIcon />}
                onClick={() => setReorderMode(!reorderMode)}
                disabled={localChapters.length < 2}
                sx={{ borderRadius: 2 }}
              >
                {reorderMode ? 'Done' : 'Reorder'}
              </Button>
            </Tooltip>

            <Tooltip title="Chapter Templates">
              <Button
                variant="outlined"
                startIcon={<TemplateIcon />}
                onClick={() => setTemplateDialogOpen(true)}
                sx={{ borderRadius: 2 }}
              >
                Templates
              </Button>
            </Tooltip>

            <Tooltip title="Add Chapter">
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setCreateDialogOpen(true)}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 100%)',
                  },
                }}
              >
                Add Chapter
              </Button>
            </Tooltip>
          </Box>
        )}
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {/* Empty State */}
      {!localChapters.length ? (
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
          <MenuBookIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}>
            No chapters yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Start organizing your story by adding chapters
          </Typography>
          {!readonly && (
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setCreateDialogOpen(true)}
                sx={{ borderRadius: 2 }}
              >
                Add First Chapter
              </Button>
              <Button
                variant="outlined"
                startIcon={<TemplateIcon />}
                onClick={() => setTemplateDialogOpen(true)}
                sx={{ borderRadius: 2 }}
              >
                Use Template
              </Button>
            </Box>
          )}
        </Box>
      ) : (
        /* Chapters Grid */
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={localChapters.map(chapter => chapter.id)}
            strategy={verticalListSortingStrategy}
          >
            <Grid container spacing={3}>
              {localChapters.map((chapter, index) => (
                <SortableChapterCard
                  key={chapter.id}
                  chapter={chapter}
                  index={index}
                  reorderMode={reorderMode}
                  readonly={readonly}
                  updating={updating}
                  onMenuOpen={handleMenuOpen}
                  formatDate={formatDate}
                />
              ))}
            </Grid>
          </SortableContext>
        </DndContext>
      )}

      {/* Chapter Actions Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: { borderRadius: 2, minWidth: 160 }
        }}
      >
        <MenuItem onClick={handleEditChapter}>
          <EditIcon sx={{ mr: 2, fontSize: 20 }} />
          Edit Chapter
        </MenuItem>
        <MenuItem onClick={handleDeleteChapter} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 2, fontSize: 20 }} />
          Delete Chapter
        </MenuItem>
      </Menu>

      {/* Create Chapter Dialog */}
      <CreateChapterDialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        storyId={storyId}
        currentChapterCount={localChapters.length}
        onChapterCreated={handleChapterCreated}
      />

      {/* Chapter Template Dialog */}
      <ChapterTemplateDialog
        open={templateDialogOpen}
        onClose={() => setTemplateDialogOpen(false)}
        storyId={storyId}
        currentChapterCount={localChapters.length}
        onChaptersCreated={(newChapters) => {
          const updatedChapters = [...localChapters, ...newChapters].sort((a, b) => (a.order || 0) - (b.order || 0));
          setLocalChapters(updatedChapters);
          onChaptersChange?.(updatedChapters);
        }}
      />

      {/* Edit Chapter Dialog */}
      <EditChapterDialog
        open={editDialogOpen}
        onClose={() => {
          setEditDialogOpen(false);
          setEditingChapter(null);
        }}
        chapter={editingChapter}
        onChapterUpdated={handleChapterUpdated}
        updating={updating}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Chapter</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{selectedChapter?.title}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleChapterDeleted}
            color="error"
            variant="contained"
            disabled={updating}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

// Edit Chapter Dialog Component
function EditChapterDialog({ open, onClose, chapter, onChapterUpdated, updating }) {
  const [formData, setFormData] = useState({
    title: '',
    imageUrl: '',
    imageKey: '',
  });

  useEffect(() => {
    if (chapter) {
      setFormData({
        title: chapter.title || '',
        imageUrl: chapter.imageUrl || '',
        imageKey: '',
      });
    }
  }, [chapter]);

  const handleSubmit = () => {
    if (!formData.title.trim()) return;

    onChapterUpdated({
      title: formData.title.trim(),
      imageUrl: formData.imageUrl || null,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Edit Chapter</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
          <TextField
            label="Chapter Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            fullWidth
            required
          />

          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>
              Chapter Cover Image
            </Typography>
            <ImageUpload
              initialImageUrl={formData.imageUrl}
              onImageUploaded={(url, key) => setFormData({ ...formData, imageUrl: url, imageKey: key })}
              onImageRemoved={() => setFormData({ ...formData, imageUrl: '', imageKey: '' })}
              prefix="chapters"
              size="medium"
              disabled={updating}
            />
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!formData.title.trim() || updating}
        >
          Update Chapter
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// Sortable Chapter Card Component
function SortableChapterCard({
  chapter,
  index,
  reorderMode,
  readonly,
  updating,
  onMenuOpen,
  formatDate
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: chapter.id,
    disabled: !reorderMode,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 1000 : 'auto',
  };

  return (
    <Grid
      item
      xs={12}
      sm={6}
      md={4}
      ref={setNodeRef}
      style={style}
      {...attributes}
    >
      <Card
        elevation={0}
        sx={{
          borderRadius: 3,
          border: '1px solid #F1F5F9',
          transition: 'all 0.3s ease',
          transform: isDragging ? 'rotate(5deg)' : 'none',
          boxShadow: isDragging
            ? '0 20px 40px rgba(40, 10, 50, 0.2)'
            : '0 4px 12px rgba(40, 10, 50, 0.08)',
          '&:hover': !reorderMode && {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 24px rgba(40, 10, 50, 0.15)',
          },
          position: 'relative',
          opacity: isDragging ? 0.5 : 1,
        }}
      >
        {/* Drag Handle */}
        {reorderMode && (
          <Box
            {...listeners}
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              zIndex: 10,
              backgroundColor: 'rgba(255,255,255,0.9)',
              borderRadius: 1,
              p: 0.5,
              cursor: 'grab',
              '&:active': { cursor: 'grabbing' },
            }}
          >
            <DragIcon color="primary" />
          </Box>
        )}

        {/* Chapter Order Badge */}
        <Chip
          label={`${chapter.order || index + 1}`}
          size="small"
          sx={{
            position: 'absolute',
            top: 8,
            right: !readonly ? 48 : 8,
            zIndex: 10,
            backgroundColor: 'primary.main',
            color: 'white',
            fontWeight: 600,
          }}
        />

        {/* Chapter Actions Menu */}
        {!readonly && (
          <IconButton
            onClick={(e) => onMenuOpen(e, chapter)}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              zIndex: 10,
              backgroundColor: 'rgba(255,255,255,0.9)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,1)',
              },
            }}
            size="small"
          >
            <MoreVertIcon fontSize="small" />
          </IconButton>
        )}

        {/* Chapter Image */}
        {chapter.imageUrl ? (
          <CardMedia
            component="img"
            height="160"
            image={chapter.imageUrl}
            alt={chapter.title}
            sx={{ objectFit: 'cover' }}
          />
        ) : (
          <Box
            sx={{
              height: 160,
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

        {/* Chapter Content */}
        <CardContent sx={{ p: 2.5 }}>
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
            {chapter.title}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <ScheduleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {formatDate(chapter.createdAt)}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              {chapter.moments?.items?.length || 0} moments
            </Typography>

            {updating && (
              <Typography variant="caption" color="primary">
                Updating...
              </Typography>
            )}
          </Box>
        </CardContent>
      </Card>
    </Grid>
  );
}