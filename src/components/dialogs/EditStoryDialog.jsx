import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Box,
  Typography,
  CircularProgress,
  IconButton,
  Alert,
  Divider,
} from '@mui/material';
import {
  Close as CloseIcon,
  Image as ImageIcon,
  Edit as EditIcon,
  Lock as LockIcon,
  LockOpen as LockOpenIcon,
} from '@mui/icons-material';
import { StoryService } from '../../services/storyService';
import ImageUpload from '../common/ImageUpload';

export default function EditStoryDialog({ open, onClose, story, onStoryUpdated }) {
  const [formData, setFormData] = useState({
    title: '',
    imageUrl: '',
    imageKey: '',
    locked: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [initialImageUrl, setInitialImageUrl] = useState('');

  useEffect(() => {
    if (story && open) {
      const initialData = {
        title: story.title || '',
        imageUrl: story.imageUrl || '',
        imageKey: '',
        locked: story.locked || false,
      };
      setFormData(initialData);
      setInitialImageUrl(story.imageUrl || '');
      setHasChanges(false);
    }
  }, [story, open]);

  const handleInputChange = (field) => (event) => {
    const newValue = field === 'locked' ? event.target.checked : event.target.value;
    setFormData({
      ...formData,
      [field]: newValue,
    });
    setError('');
    setHasChanges(true);
  };

  const handleImageUploaded = (url, key) => {
    setFormData({
      ...formData,
      imageUrl: url,
      imageKey: key,
    });
    setError('');
    setHasChanges(true);
  };

  const handleImageRemoved = () => {
    setFormData({
      ...formData,
      imageUrl: '',
      imageKey: '',
    });
    setError('');
    setHasChanges(true);
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      setError('Story title is required');
      return;
    }

    if (!hasChanges) {
      handleClose();
      return;
    }

    setLoading(true);
    setError('');

    try {
      const updates = {
        title: formData.title.trim(),
        imageUrl: formData.imageUrl.trim() || null,
        imageKey: formData.imageKey || '',
        locked: formData.locked,
      };

      console.log('Updating story with:', updates);

      const result = await StoryService.updateStory(story.id, updates);

      console.log('Update result:', result);

      if (result.success) {
        // Wait for parent to update before closing
        await onStoryUpdated(result.story);
        handleClose();
      } else {
        console.error('Update failed:', result.error);
        setError(result.error || 'Failed to update story');
      }
    } catch (err) {
      console.error('Error updating story:', err);
      setError('Failed to update story. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (story) {
      setFormData({
        title: story.title || '',
        imageUrl: story.imageUrl || '',
        imageKey: '',
        locked: story.locked || false,
      });
    }
    setInitialImageUrl('');
    setError('');
    setLoading(false);
    setHasChanges(false);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 1,
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <EditIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Edit Story
          </Typography>
        </Box>
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 0 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Story Title */}
          <TextField
            label="Story Title"
            value={formData.title}
            onChange={handleInputChange('title')}
            fullWidth
            required
            placeholder="Enter a memorable title for your story"
            error={error.includes('title')}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              },
            }}
          />

          {/* Cover Image Upload */}
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>
              Story Cover Image
            </Typography>
            <ImageUpload
              onImageUploaded={handleImageUploaded}
              onImageRemoved={handleImageRemoved}
              prefix="stories"
              size="large"
              disabled={loading}
              initialImageUrl={initialImageUrl}
            />
          </Box>

          <Divider />

          {/* Privacy Settings */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Privacy Settings
            </Typography>

            <FormControlLabel
              control={
                <Switch
                  checked={formData.locked}
                  onChange={handleInputChange('locked')}
                  color="primary"
                />
              }
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {formData.locked ? <LockIcon /> : <LockOpenIcon />}
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      Private Story
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {formData.locked
                        ? 'Only invited collaborators can view and contribute'
                        : 'Anyone with the invite code can view and contribute'
                      }
                    </Typography>
                  </Box>
                </Box>
              }
              sx={{ alignItems: 'flex-start' }}
            />
          </Box>

          {/* Story Info */}
          {story && (
            <Box
              sx={{
                p: 3,
                borderRadius: 2,
                backgroundColor: 'background.default',
                border: '1px solid #E2E8F0',
              }}
            >
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                📊 Story Information:
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  <strong>Invite Code:</strong> {story.inviteCode}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Created:</strong> {new Date(story.createdAt).toLocaleDateString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Last Updated:</strong> {new Date(story.updatedAt).toLocaleDateString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Chapters:</strong> {story.chapters?.items?.length || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Contributors:</strong> {story.storyUsers?.items?.length || 1}
                </Typography>
              </Box>
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              {error}
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 2 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            px: 3,
          }}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading || !hasChanges}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            px: 3,
            background: hasChanges
              ? 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)'
              : 'rgba(0, 0, 0, 0.12)',
            '&:hover': {
              background: hasChanges
                ? 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 100%)'
                : 'rgba(0, 0, 0, 0.12)',
            },
          }}
        >
          {loading ? (
            <>
              <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
              Updating...
            </>
          ) : hasChanges ? (
            'Save Changes'
          ) : (
            'No Changes'
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}