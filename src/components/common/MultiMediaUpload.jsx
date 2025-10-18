import { useState, useRef } from 'react';
import MediaPreviewDialog from '../dialogs/MediaPreviewDialog';
import {
  Box,
  Button,
  Typography,
  LinearProgress,
  IconButton,
  Alert,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Chip,
  TextField,
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Close as CloseIcon,
  Image as ImageIcon,
  VideoLibrary as VideoIcon,
  AttachFile as FileIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  Edit as EditIcon,
  Check as CheckIcon,
} from '@mui/icons-material';
import { ImageService } from '../../services/imageService';

const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB for videos
const MAX_IMAGE_SIZE = 20 * 1024 * 1024; // 20MB for images
const MAX_TOTAL_SIZE = 500 * 1024 * 1024; // 500MB total per upload session

export default function MultiMediaUpload({
  onFilesUploaded,
  onFileRemoved,
  onPrimaryChanged,
  initialFiles = [],
  prefix = 'moments',
  disabled = false,
  maxFiles = 10,
  acceptVideo = true,
  showPrimarySelection = true,
  showCaptions = true,
}) {
  const [files, setFiles] = useState(initialFiles);
  const [uploading, setUploading] = useState({});
  const [progress, setProgress] = useState({});
  const [error, setError] = useState('');
  const [captions, setCaptions] = useState({});
  const [editingCaption, setEditingCaption] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const fileInputRef = useRef(null);

  const getFileType = (file) => {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('video/')) return 'video';
    return 'file';
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'image':
        return <ImageIcon />;
      case 'video':
        return <VideoIcon />;
      default:
        return <FileIcon />;
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleFileSelect = (event) => {
    const selectedFiles = Array.from(event.target.files);
    handleFilesUpload(selectedFiles);
  };

  const handleFilesUpload = async (selectedFiles) => {
    if (files.length + selectedFiles.length > maxFiles) {
      setError(`Maximum ${maxFiles} files allowed`);
      return;
    }

    // Calculate total current file size
    const currentTotalSize = files.reduce((sum, f) => sum + (f.size || 0), 0);
    const newTotalSize = Array.from(selectedFiles).reduce((sum, f) => sum + f.size, 0);

    if (currentTotalSize + newTotalSize > MAX_TOTAL_SIZE) {
      setError(`Total file size would exceed 500MB limit. Current: ${formatFileSize(currentTotalSize)}`);
      return;
    }

    setError('');
    const newFiles = [];

    for (const file of selectedFiles) {
      const fileType = getFileType(file);

      // Check file size based on type
      if (fileType === 'video') {
        if (file.size > MAX_FILE_SIZE) {
          setError(`${file.name} exceeds maximum video size of 500MB`);
          continue;
        }
        if (!acceptVideo) {
          setError('Video files are not allowed');
          continue;
        }
      } else if (fileType === 'image') {
        if (file.size > MAX_IMAGE_SIZE) {
          setError(`${file.name} exceeds maximum image size of 20MB`);
          continue;
        }
      } else {
        setError(`${file.name} is not a supported file type`);
        continue;
      }

      const fileId = `${Date.now()}_${Math.random()}`;
      const previewUrl = URL.createObjectURL(file);

      const fileObj = {
        id: fileId,
        name: file.name,
        size: file.size,
        type: fileType,
        preview: previewUrl,
        file,
      };

      newFiles.push(fileObj);
      setFiles(prev => [...prev, fileObj]);

      uploadFile(fileObj);
    }
  };

  const uploadFile = async (fileObj) => {
    setUploading(prev => ({ ...prev, [fileObj.id]: true }));
    setProgress(prev => ({ ...prev, [fileObj.id]: 0 }));

    try {
      // Use new uploadMedia method that supports images, videos, and audio
      const result = await ImageService.uploadMedia(
        fileObj.file,
        prefix,
        (progressPercent) => {
          setProgress(prev => ({ ...prev, [fileObj.id]: progressPercent }));
        },
        true,
        { allowVideo: acceptVideo, allowAudio: true } // Allow audio by default
      );

      if (result.success) {
        const uploadedFileData = { ...fileObj, url: result.url, key: result.key, uploaded: true, mediaType: result.type };

        setFiles(prev => {
          const updated = prev.map(f =>
            f.id === fileObj.id
              ? uploadedFileData
              : f
          );
          const hasPrimary = updated.some(f => f.isPrimary);
          if (!hasPrimary && result.type === 'image') {
            // Only set first image as primary (not video or audio)
            return updated.map(f =>
              f.id === fileObj.id && f.type === 'image' ? { ...f, isPrimary: true } : f
            );
          }
          return updated;
        });
        setProgress(prev => ({ ...prev, [fileObj.id]: 100 }));
        onFilesUploaded?.(uploadedFileData);
      } else {
        setError(`Failed to upload ${fileObj.name}: ${result.error}`);
        setFiles(prev => prev.filter(f => f.id !== fileObj.id));
      }
    } catch (err) {
      setError(`Failed to upload ${fileObj.name}: ${err.message}`);
      setFiles(prev => prev.filter(f => f.id !== fileObj.id));
    } finally {
      setUploading(prev => {
        const newState = { ...prev };
        delete newState[fileObj.id];
        return newState;
      });
    }
  };

  const handleRemoveFile = async (fileId) => {
    const file = files.find(f => f.id === fileId);
    if (!file) return;

    if (file.key) {
      await ImageService.deleteImage(file.key);
    }

    if (file.preview && file.preview.startsWith('blob:')) {
      URL.revokeObjectURL(file.preview);
    }

    setFiles(prev => prev.filter(f => f.id !== fileId));
    onFileRemoved?.(file);

    setProgress(prev => {
      const newState = { ...prev };
      delete newState[fileId];
      return newState;
    });

    setCaptions(prev => {
      const newState = { ...prev };
      delete newState[fileId];
      return newState;
    });
  };

  const handleSetPrimary = (fileId) => {
    setFiles(prev => prev.map(f => ({
      ...f,
      isPrimary: f.id === fileId,
    })));
    const primaryFile = files.find(f => f.id === fileId);
    onPrimaryChanged?.(primaryFile);
  };

  const handleCaptionChange = (fileId, caption) => {
    setCaptions(prev => ({ ...prev, [fileId]: caption }));
    setFiles(prev => prev.map(f =>
      f.id === fileId ? { ...f, caption } : f
    ));
  };

  const handleSaveCaption = (fileId) => {
    setEditingCaption(null);
  };

  const handlePreview = (fileId) => {
    const index = files.findIndex(f => f.id === fileId);
    if (index !== -1) {
      setPreviewIndex(index);
      setPreviewOpen(true);
    }
  };

  const handleClick = () => {
    if (!disabled && files.length < maxFiles) {
      fileInputRef.current?.click();
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    if (!disabled && files.length < maxFiles) {
      event.dataTransfer.dropEffect = 'copy';
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    if (disabled || files.length >= maxFiles) return;

    const droppedFiles = Array.from(event.dataTransfer.files);
    handleFilesUpload(droppedFiles);
  };

  const acceptTypes = acceptVideo
    ? 'image/*,video/*,audio/*'  // Support images, videos, and audio
    : 'image/jpeg,image/jpg,image/png,image/webp,image/gif';

  return (
    <Box>
      {files.length === 0 && (
        <Box
          onClick={handleClick}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          sx={{
            border: '2px dashed',
            borderColor: error ? 'error.main' : 'grey.300',
            borderRadius: 3,
            p: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: disabled || files.length >= maxFiles ? 'default' : 'pointer',
            backgroundColor: 'grey.50',
            transition: 'all 0.3s ease',
            minHeight: 200,
            '&:hover': disabled || files.length >= maxFiles ? {} : {
              borderColor: 'primary.main',
              backgroundColor: 'rgba(206, 124, 222, 0.05)',
            },
          }}
        >
          <CloudUploadIcon sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" align="center" sx={{ mb: 1 }}>
            Drag & drop files here
          </Typography>
          <Typography variant="body2" color="text.disabled" align="center">
            or click to browse
          </Typography>
          <Typography variant="caption" color="text.disabled" align="center" sx={{ mt: 2 }}>
            {acceptVideo ? 'Images (20MB), Videos (500MB) & Audio (100MB)' : 'Images only (20MB)'} • Max {maxFiles} files
          </Typography>
        </Box>
      )}

      {files.length > 0 && (
        <>
          <Grid container spacing={2}>
            {files.map((file) => {
              const isUploading = uploading[file.id];
              const uploadProgress = progress[file.id] || 0;

              return (
                <Grid item xs={12} sm={6} md={4} key={file.id}>
                  <Card sx={{
                    position: 'relative',
                    borderRadius: 2,
                    border: file.isPrimary ? '2px solid #CE7CDE' : '1px solid #E2E8F0',
                    boxShadow: file.isPrimary ? '0 4px 12px rgba(206, 124, 222, 0.2)' : 'none',
                  }}>
                    {file.type === 'image' ? (
                      <CardMedia
                        component="img"
                        height="140"
                        image={file.preview || file.url}
                        alt={file.name}
                        onClick={() => file.uploaded && handlePreview(file.id)}
                        sx={{
                          objectFit: 'cover',
                          cursor: file.uploaded ? 'pointer' : 'default',
                        }}
                      />
                    ) : (
                      <Box
                        onClick={() => file.uploaded && handlePreview(file.id)}
                        sx={{
                          height: 140,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: 'grey.100',
                          cursor: file.uploaded ? 'pointer' : 'default',
                        }}
                      >
                        <VideoIcon sx={{ fontSize: 64, color: 'grey.400' }} />
                      </Box>
                    )}

                    {showPrimarySelection && !disabled && file.uploaded && (
                      <IconButton
                        onClick={() => handleSetPrimary(file.id)}
                        disabled={isUploading}
                        sx={{
                          position: 'absolute',
                          top: 8,
                          left: 8,
                          backgroundColor: file.isPrimary ? 'rgba(206, 124, 222, 0.95)' : 'rgba(255, 255, 255, 0.9)',
                          color: file.isPrimary ? 'white' : '#CE7CDE',
                          width: 32,
                          height: 32,
                          '&:hover': {
                            backgroundColor: file.isPrimary ? 'rgba(206, 124, 222, 1)' : 'rgba(255, 255, 255, 1)',
                          },
                        }}
                        size="small"
                      >
                        {file.isPrimary ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
                      </IconButton>
                    )}

                    {!disabled && (
                      <IconButton
                        onClick={() => handleRemoveFile(file.id)}
                        disabled={isUploading}
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          backgroundColor: 'rgba(0, 0, 0, 0.6)',
                          color: 'white',
                          width: 32,
                          height: 32,
                          '&:hover': {
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                          },
                        }}
                        size="small"
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}

                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            flex: 1,
                          }}
                        >
                          {file.name}
                        </Typography>
                        {file.isPrimary && (
                          <Chip
                            label="Primary"
                            size="small"
                            sx={{
                              backgroundColor: '#CE7CDE',
                              color: 'white',
                              height: 20,
                              fontSize: '0.7rem',
                            }}
                          />
                        )}
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip
                          label={file.type}
                          size="small"
                          icon={getFileIcon(file.type)}
                          sx={{ textTransform: 'uppercase' }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {formatFileSize(file.size)}
                        </Typography>
                      </Box>

                      {showCaptions && file.uploaded && (
                        <Box sx={{ mt: 1 }}>
                          {editingCaption === file.id ? (
                            <Box sx={{ display: 'flex', gap: 1 }}>
                              <TextField
                                size="small"
                                fullWidth
                                placeholder="Add caption..."
                                value={captions[file.id] || ''}
                                onChange={(e) => handleCaptionChange(file.id, e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    handleSaveCaption(file.id);
                                  }
                                }}
                                autoFocus
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    fontSize: '0.875rem',
                                  },
                                }}
                              />
                              <IconButton
                                size="small"
                                onClick={() => handleSaveCaption(file.id)}
                                sx={{ color: 'primary.main' }}
                              >
                                <CheckIcon fontSize="small" />
                              </IconButton>
                            </Box>
                          ) : (
                            <Box
                              onClick={() => !disabled && setEditingCaption(file.id)}
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                cursor: disabled ? 'default' : 'pointer',
                                p: 0.5,
                                borderRadius: 1,
                                '&:hover': disabled ? {} : {
                                  backgroundColor: 'rgba(0, 0, 0, 0.02)',
                                },
                              }}
                            >
                              <EditIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{
                                  fontStyle: captions[file.id] ? 'normal' : 'italic',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                  flex: 1,
                                }}
                              >
                                {captions[file.id] || 'Add caption...'}
                              </Typography>
                            </Box>
                          )}
                        </Box>
                      )}

                      {isUploading && (
                        <Box sx={{ mt: 1 }}>
                          <LinearProgress
                            variant="determinate"
                            value={uploadProgress}
                            sx={{
                              height: 6,
                              borderRadius: 3,
                              backgroundColor: 'rgba(206, 124, 222, 0.2)',
                              '& .MuiLinearProgress-bar': {
                                backgroundColor: '#CE7CDE',
                              },
                            }}
                          />
                          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                            Uploading... {uploadProgress}%
                          </Typography>
                        </Box>
                      )}

                      {file.uploaded && (
                        <Chip
                          label="Uploaded"
                          color="success"
                          size="small"
                          sx={{ mt: 1 }}
                        />
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          {files.length < maxFiles && (
            <Button
              variant="outlined"
              startIcon={<CloudUploadIcon />}
              onClick={handleClick}
              disabled={disabled}
              sx={{
                mt: 2,
                borderRadius: 2,
                textTransform: 'none',
                borderColor: 'grey.300',
                color: 'text.secondary',
                '&:hover': {
                  borderColor: 'primary.main',
                  backgroundColor: 'rgba(206, 124, 222, 0.05)',
                },
              }}
            >
              Add More Files ({files.length}/{maxFiles})
            </Button>
          )}
        </>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={acceptTypes}
        onChange={handleFileSelect}
        style={{ display: 'none' }}
        disabled={disabled || files.length >= maxFiles}
        multiple
      />

      {error && (
        <Alert
          severity="error"
          sx={{ mt: 2, borderRadius: 2 }}
          onClose={() => setError('')}
        >
          {error}
        </Alert>
      )}

      <MediaPreviewDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        media={files.filter(f => f.uploaded)}
        initialIndex={previewIndex}
      />
    </Box>
  );
}
