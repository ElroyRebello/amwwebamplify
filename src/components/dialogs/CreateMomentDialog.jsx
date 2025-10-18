import { useState, useEffect, useCallback, useRef } from 'react';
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
  Chip,
  InputAdornment,
  Divider,
  Autocomplete,
  Avatar,
} from '@mui/material';
import {
  Close as CloseIcon,
  Image as ImageIcon,
  PhotoLibrary as PhotoLibraryIcon,
  Schedule as ScheduleIcon,
  People as PeopleIcon,
  Add as AddIcon,
  Check as CheckIcon,
} from '@mui/icons-material';
import { StoryService } from '../../services/storyService';
import MultiMediaUpload from '../common/MultiMediaUpload';

export default function CreateMomentDialog({ open, onClose, chapterId, onMomentCreated, storyMembers = [] }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    uploadedFiles: [],
    taggedUserIds: [],
    timestamp: new Date().toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newTag, setNewTag] = useState('');
  const [autoSaveStatus, setAutoSaveStatus] = useState('');
  const [creationProgress, setCreationProgress] = useState({ current: 0, total: 0 });
  const [showSuccess, setShowSuccess] = useState(false);
  const autoSaveTimeoutRef = useRef(null);
  const storageKey = `moment-draft-${chapterId}`;

  useEffect(() => {
    if (open && chapterId) {
      const savedDraft = localStorage.getItem(storageKey);
      if (savedDraft) {
        try {
          const parsed = JSON.parse(savedDraft);
          setFormData(parsed);
          setAutoSaveStatus('Draft restored');
          setTimeout(() => setAutoSaveStatus(''), 3000);
        } catch (e) {
          console.error('Failed to load draft:', e);
        }
      }
    }
  }, [open, chapterId, storageKey]);

  const saveDraft = useCallback(() => {
    if (!formData.title && !formData.description && formData.uploadedFiles.length === 0) {
      return;
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(formData));
      setAutoSaveStatus('Saved');
      setTimeout(() => setAutoSaveStatus(''), 2000);
    } catch (e) {
      console.error('Failed to save draft:', e);
    }
  }, [formData, storageKey]);

  useEffect(() => {
    if (open && (formData.title || formData.description || formData.uploadedFiles.length > 0)) {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
      autoSaveTimeoutRef.current = setTimeout(() => {
        saveDraft();
      }, 2000);
    }
    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, [formData, open, saveDraft]);

  const clearDraft = useCallback(() => {
    try {
      localStorage.removeItem(storageKey);
      setAutoSaveStatus('');
    } catch (e) {
      console.error('Failed to clear draft:', e);
    }
  }, [storageKey]);

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value,
    });
    setError('');
  };

  const handleFilesUploaded = (uploadedFile) => {
    setFormData(prev => ({
      ...prev,
      uploadedFiles: [...prev.uploadedFiles, uploadedFile],
    }));
  };

  const handleFileRemoved = (removedFile) => {
    setFormData(prev => ({
      ...prev,
      uploadedFiles: prev.uploadedFiles.filter(f => f.id !== removedFile.id),
    }));
  };

  const handlePrimaryChanged = (primaryFile) => {
    setFormData(prev => ({
      ...prev,
      uploadedFiles: prev.uploadedFiles.map(f => ({
        ...f,
        isPrimary: f.id === primaryFile.id,
      })),
    }));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.taggedUserIds.includes(newTag.trim())) {
      setFormData({
        ...formData,
        taggedUserIds: [...formData.taggedUserIds, newTag.trim()],
      });
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData({
      ...formData,
      taggedUserIds: formData.taggedUserIds.filter(tag => tag !== tagToRemove),
    });
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      setError('Moment title is required');
      return;
    }

    const uploadedFiles = formData.uploadedFiles.filter(f => f.uploaded);

    if (uploadedFiles.length === 0) {
      setError('Please upload at least one file');
      return;
    }

    setLoading(true);
    setError('');
    setCreationProgress({ current: 0, total: uploadedFiles.length });

    try {
      const timestamp = new Date(formData.timestamp).getTime();

      console.log('Creating moments for', uploadedFiles.length, 'files');

      // Create a moment for each uploaded file
      const createdMoments = [];
      for (let i = 0; i < uploadedFiles.length; i++) {
        // Update progress
        setCreationProgress({ current: i + 1, total: uploadedFiles.length });

        const file = uploadedFiles[i];
        const momentData = {
          title: uploadedFiles.length === 1 ? formData.title.trim() : `${formData.title.trim()} (${i + 1}/${uploadedFiles.length})`,
          description: formData.description.trim(),
          mediaId: file.key || null,
          imageKey: file.key || null, // Pass S3 key separately
          imageUrl: file.url || null, // Pass temporary URL
          taggedUserIds: formData.taggedUserIds,
          timestamp: timestamp,
          order: i + 1,
        };

        console.log(`Creating moment ${i + 1}/${uploadedFiles.length}:`, momentData);

        const result = await StoryService.createMoment(chapterId, momentData);

        if (result.success) {
          createdMoments.push(result.moment);
        } else {
          console.error('Create moment failed:', result.error);
          setError(`Failed to create moment ${i + 1}: ${result.error || 'Unknown error'}`);
          setLoading(false);
          setCreationProgress({ current: 0, total: 0 });
          return;
        }
      }

      if (createdMoments.length > 0) {
        console.log('All moments created successfully!');

        // Show success message
        setShowSuccess(true);
        setCreationProgress({ current: 0, total: 0 });

        // Wait to show success message
        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log('Notifying parent and triggering refresh...');

        clearDraft();
        setShowSuccess(false);
        setLoading(false);
        handleClose();

        // Notify parent ONCE after all moments are created
        // This will trigger the GraphQL refetch in the parent component
        onMomentCreated(createdMoments[createdMoments.length - 1]);
      }
    } catch (err) {
      console.error('Error creating moments:', err);
      setError('Failed to create moments. Please try again.');
      setLoading(false);
      setCreationProgress({ current: 0, total: 0 });
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      description: '',
      uploadedFiles: [],
      taggedUserIds: [],
      timestamp: new Date().toISOString().split('T')[0],
    });
    setNewTag('');
    setError('');
    setLoading(false);
    onClose();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAddTag();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={loading ? () => {} : handleClose}
      maxWidth="md"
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
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
          <PhotoLibraryIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Capture New Moment
          </Typography>
          {autoSaveStatus && (
            <Chip
              label={autoSaveStatus}
              size="small"
              sx={{
                backgroundColor: 'success.light',
                color: 'success.dark',
                height: 24,
                fontSize: '0.75rem',
              }}
            />
          )}
        </Box>
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Progress Indicator */}
          {loading && !showSuccess && creationProgress.total > 0 && (
            <Box
              sx={{
                p: 3,
                borderRadius: 2,
                backgroundColor: 'primary.light',
                border: '2px solid',
                borderColor: 'primary.main',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <CircularProgress size={24} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Creating moments for {creationProgress.total} {creationProgress.total === 1 ? 'file' : 'files'}
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ fontWeight: 600, color: 'primary.dark' }}>
                Creating moment {creationProgress.current}/{creationProgress.total}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Please wait... Do not close this dialog.
              </Typography>
            </Box>
          )}

          {/* Success Message */}
          {showSuccess && (
            <Box
              sx={{
                p: 3,
                borderRadius: 2,
                backgroundColor: 'success.light',
                border: '2px solid',
                borderColor: 'success.main',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <CheckIcon sx={{ color: 'success.dark', fontSize: 32 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, color: 'success.dark' }}>
                  All moments created successfully!
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ fontWeight: 600, color: 'success.dark' }}>
                Refresh the page for moments to sparkle in your chapters ✨
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                Please wait while we load your new moments.
              </Typography>
            </Box>
          )}

          {/* Title and Date */}
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mt: 2 }}>
            <TextField
              label="Moment Title"
              value={formData.title}
              onChange={handleInputChange('title')}
              fullWidth
              required
              placeholder="What happened in this moment?"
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
            <TextField
              label="Date"
              type="date"
              value={formData.timestamp}
              onChange={handleInputChange('timestamp')}
              fullWidth
              InputLabelProps={{
                shrink: true,
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <ScheduleIcon />
                  </InputAdornment>
                ),
              }}
              sx={{
                minWidth: { sm: 240 },
                maxWidth: { sm: 240 },
                flexShrink: 0,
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

          {/* Description */}
          <TextField
            label="Description"
            value={formData.description}
            onChange={handleInputChange('description')}
            fullWidth
            multiline
            rows={4}
            placeholder="Describe this moment in detail... What happened? How did it feel? Who was there?"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              },
            }}
          />

          {/* Media Upload */}
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>
              Photos & Videos
            </Typography>
            <MultiMediaUpload
              onFilesUploaded={handleFilesUploaded}
              onFileRemoved={handleFileRemoved}
              onPrimaryChanged={handlePrimaryChanged}
              initialFiles={formData.uploadedFiles}
              prefix="moments"
              disabled={loading}
              maxFiles={10}
              acceptVideo={true}
            />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              Upload up to 10 files • Images & Videos supported • Max 500MB per file<br />
              Click the star icon to mark a file as primary (will be used as moment's main image)
            </Typography>
          </Box>

          <Divider />

          {/* Tagged People Section */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <PeopleIcon />
              Tag People
            </Typography>

            <Autocomplete
              multiple
              options={storyMembers}
              value={storyMembers.filter(member => formData.taggedUserIds.includes(member.userId))}
              onChange={(event, newValue) => {
                setFormData({
                  ...formData,
                  taggedUserIds: newValue.map(member => member.userId),
                });
              }}
              getOptionLabel={(option) => {
                const user = option.user || option;
                return `${user.name || ''} ${user.lastName || ''}`.trim() || 'Unknown User';
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Search and select members..."
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    },
                  }}
                />
              )}
              renderOption={(props, option) => {
                const user = option.user || option;
                const fullName = `${user.name || ''} ${user.lastName || ''}`.trim() || 'Unknown User';
                const initials = user.name?.[0]?.toUpperCase() || '?';

                return (
                  <Box component="li" {...props} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                      src={user.imageUrl}
                      sx={{
                        width: 32,
                        height: 32,
                        backgroundColor: '#CE7CDE',
                        fontSize: '0.875rem',
                      }}
                    >
                      {!user.imageUrl && initials}
                    </Avatar>
                    <Typography>{fullName}</Typography>
                  </Box>
                );
              }}
              renderTags={(tagValue, getTagProps) =>
                tagValue.map((option, index) => {
                  const user = option.user || option;
                  const fullName = `${user.name || ''} ${user.lastName || ''}`.trim() || 'Unknown User';
                  const initials = user.name?.[0]?.toUpperCase() || '?';

                  return (
                    <Chip
                      {...getTagProps({ index })}
                      avatar={
                        <Avatar
                          src={user.imageUrl}
                          sx={{
                            width: 24,
                            height: 24,
                            backgroundColor: '#CE7CDE',
                            fontSize: '0.75rem',
                          }}
                        >
                          {!user.imageUrl && initials}
                        </Avatar>
                      }
                      label={fullName}
                      sx={{ borderRadius: 2 }}
                    />
                  );
                })
              }
              disabled={loading}
              sx={{ mb: 2 }}
            />

            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
              Tag story members who were part of this moment or should be notified about it
            </Typography>
          </Box>

          {/* Tips Box */}
          <Box
            sx={{
              p: 3,
              borderRadius: 2,
              backgroundColor: 'background.default',
              border: '1px solid #E2E8F0',
            }}
          >
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              💡 Moment Tips:
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
              • Be specific about what made this moment special
              <br />
              • Include emotions and feelings, not just facts
              <br />
              • Tag people to share the memory with them
              <br />
              • Add photos to make the moment come alive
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
              Capturing...
            </>
          ) : (
            'Capture Moment'
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}