import { useState } from 'react';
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
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { StoryService } from '../../services/storyService';
import ImageUpload from '../common/ImageUpload';

export default function CreateStoryDialog({ open, onClose, onStoryCreated }) {
  const [formData, setFormData] = useState({
    title: '',
    imageUrl: '',
    imageKey: '',
    locked: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value,
    });
    setError('');
  };

  const handleSwitchChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.checked,
    });
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      setError('Story title is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await StoryService.createStory(formData);

      if (result.success) {
        onStoryCreated(result.story);
        handleClose();
      } else {
        setError(result.error || 'Failed to create story');
      }
    } catch (err) {
      setError('Failed to create story. Please try again.');
      console.error('Error creating story:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      imageUrl: '',
      imageKey: '',
      locked: false,
    });
    setError('');
    setLoading(false);
    onClose();
  };

  const handleImageUploaded = (url, key) => {
    setFormData({
      ...formData,
      imageUrl: url,
      imageKey: key,
    });
  };

  const handleImageRemoved = () => {
    setFormData({
      ...formData,
      imageUrl: '',
      imageKey: '',
    });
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
        <Box sx={{ fontWeight: 700, fontSize: '1.5rem' }}>
          Create New Story
        </Box>
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 0 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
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

          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>
              Cover Image
            </Typography>
            <ImageUpload
              onImageUploaded={handleImageUploaded}
              onImageRemoved={handleImageRemoved}
              prefix="stories"
              size="medium"
              disabled={loading}
            />
          </Box>

          <FormControlLabel
            control={
              <Switch
                checked={formData.locked}
                onChange={handleSwitchChange('locked')}
                color="primary"
              />
            }
            label={
              <Box>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  Private Story
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Only invited collaborators can view and contribute
                </Typography>
              </Box>
            }
          />

          {error && (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {error}
            </Typography>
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
          disabled={loading}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            px: 3,
            background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 100%)',
            },
          }}
        >
          {loading ? (
            <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
          ) : null}
          Create Story
        </Button>
      </DialogActions>
    </Dialog>
  );
}