import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
  IconButton,
  Alert,
} from '@mui/material';
import { Close as CloseIcon, MenuBook as MenuBookIcon } from '@mui/icons-material';
import { StoryService } from '../../services/storyService';
import MultiMediaUpload from '../common/MultiMediaUpload';

export default function CreateChapterDialog({ open, onClose, storyId, currentChapterCount, onChapterCreated }) {
  const [formData, setFormData] = useState({
    title: '',
    imageUrl: '',
    imageKey: '',
    order: currentChapterCount + 1,
  });
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value,
    });
    setError('');
  };

  const handleFilesUploaded = (fileData) => {
    // Only allow one file for chapter cover
    setUploadedFiles([fileData]);
    setFormData(prevForm => ({
      ...prevForm,
      imageUrl: fileData.url,
      imageKey: fileData.key,
    }));
  };

  const handleFileRemoved = (fileData) => {
    setUploadedFiles([]);
    setFormData(prevForm => ({
      ...prevForm,
      imageUrl: '',
      imageKey: '',
    }));
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      setError('Chapter title is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await StoryService.createChapter(storyId, {
        title: formData.title.trim(),
        imageKey: formData.imageKey || null, // Pass S3 key separately
        imageUrl: formData.imageUrl || null, // Pass URL for display
        order: formData.order,
      });

      if (result.success) {
        const chapter = result.chapter;
        console.log('Chapter created successfully:', chapter);

        // Call the callback to update parent component
        // Parent will handle closing the dialog after refetch
        await onChapterCreated(chapter);

        // Reset form state after successful creation
        setFormData({
          title: '',
          imageUrl: '',
          imageKey: '',
          order: currentChapterCount + 1,
        });
        setUploadedFiles([]);
        setError('');
      } else {
        setError(result.error || 'Failed to create chapter');
      }
    } catch (err) {
      setError('Failed to create chapter. Please try again.');
      console.error('Error creating chapter:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      imageUrl: '',
      imageKey: '',
      order: currentChapterCount + 1,
    });
    setUploadedFiles([]);
    setError('');
    setLoading(false);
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
          <MenuBookIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Add New Chapter
          </Typography>
        </Box>
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>
              Chapter Number
            </Typography>
            <TextField
              label="Chapter Order"
              type="number"
              value={formData.order}
              onChange={handleInputChange('order')}
              inputProps={{ min: 1 }}
              InputLabelProps={{
                shrink: true,
              }}
              sx={{
                width: 150,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
                '& .MuiInputLabel-root': {
                  backgroundColor: 'background.paper',
                  paddingLeft: 0.5,
                  paddingRight: 0.5,
                },
              }}
            />
          </Box>

          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>
              Chapter Title
            </Typography>
            <TextField
              label="Chapter Title"
              value={formData.title}
              onChange={handleInputChange('title')}
              fullWidth
              required
              placeholder="Enter chapter title..."
              error={error.includes('title')}
              InputLabelProps={{
                shrink: true,
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
                '& .MuiInputLabel-root': {
                  backgroundColor: 'background.paper',
                  paddingLeft: 0.5,
                  paddingRight: 0.5,
                },
              }}
            />
          </Box>

          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>
              Chapter Cover Image
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Upload 1 cover image • Max 20MB • Images only (JPG, PNG, WebP, GIF)
            </Typography>
            <MultiMediaUpload
              onFilesUploaded={handleFilesUploaded}
              onFileRemoved={handleFileRemoved}
              initialFiles={uploadedFiles}
              prefix="chapters"
              disabled={loading}
              maxFiles={1}
              acceptVideo={false}
              showPrimarySelection={false}
              showCaptions={false}
            />
          </Box>

          <Box
            sx={{
              p: 3,
              borderRadius: 2,
              backgroundColor: 'background.default',
              border: '1px solid #E2E8F0',
            }}
          >
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              💡 Chapter Tips:
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
              • The cover image represents this chapter visually
              <br />
              • After creating the chapter, you can add multiple photos/videos as moments
              <br />
              • Use descriptive titles that hint at the chapter's content
            </Typography>
          </Box>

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
            <>
              <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
              Creating...
            </>
          ) : (
            'Create Chapter'
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}