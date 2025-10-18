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
  IconButton,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  InputAdornment,
} from '@mui/material';
import {
  Close as CloseIcon,
  GroupAdd as GroupAddIcon,
  QrCode as QrCodeIcon,
  Search as SearchIcon,
  Lock as LockIcon,
  Public as PublicIcon,
  People as PeopleIcon,
  MenuBook as MenuBookIcon,
  Check as CheckIcon,
} from '@mui/icons-material';
import { StoryService } from '../../services/storyService';

export default function JoinStoryDialog({ open, onClose, onStoryJoined }) {
  const [inviteCode, setInviteCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [foundStory, setFoundStory] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [step, setStep] = useState('enter'); // 'enter', 'preview', 'joining', 'success'

  const handleSearchStory = async () => {
    if (!inviteCode.trim()) {
      setError('Please enter an invite code');
      return;
    }

    setSearching(true);
    setError('');
    setFoundStory(null);

    try {
      const result = await StoryService.findStoryByInviteCode(inviteCode.trim());

      if (result.success && result.story) {
        setFoundStory(result.story);
        setStep('preview');
      } else {
        setError('Story not found. Please check the invite code and try again.');
      }
    } catch (error) {
      console.error('Error searching for story:', error);
      setError('Failed to search for story. Please try again.');
    } finally {
      setSearching(false);
    }
  };

  const handleJoinStory = async () => {
    if (!foundStory) return;

    setLoading(true);
    setError('');
    setStep('joining');

    try {
      const result = await StoryService.joinStory(foundStory.id);

      if (result.success) {
        setSuccess(`Successfully joined "${foundStory.title}"!`);
        setStep('success');
        onStoryJoined?.(foundStory);
      } else {
        setError(result.error || 'Failed to join story');
        setStep('preview');
      }
    } catch (error) {
      console.error('Error joining story:', error);
      setError('Failed to join story. Please try again.');
      setStep('preview');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setInviteCode('');
    setFoundStory(null);
    setError('');
    setSuccess('');
    setStep('enter');
    setLoading(false);
    setSearching(false);
    onClose();
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && step === 'enter') {
      handleSearchStory();
    }
  };

  const formatInviteCode = (code) => {
    return code.toUpperCase().replace(/(.{3})/g, '$1 ').trim();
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
          <GroupAddIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Join Story
          </Typography>
        </Box>
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 0 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Step 1: Enter Invite Code */}
          {step === 'enter' && (
            <>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                Enter an invite code to join a story and start collaborating with others.
              </Typography>

              <Box>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <QrCodeIcon fontSize="small" />
                  Invite Code
                </Typography>
                <TextField
                  fullWidth
                  value={inviteCode}
                  onChange={(e) => {
                    setInviteCode(e.target.value.toUpperCase());
                    setError('');
                  }}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter invite code (e.g., ABC123)"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <QrCodeIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      fontFamily: 'monospace',
                      fontSize: '1.1rem',
                      letterSpacing: 1,
                    },
                  }}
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
                  💡 How to get an invite code:
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  • Ask the story creator to share the invite code with you
                  <br />
                  • Check your email for story invitations
                  <br />
                  • Invite codes are usually 6 characters long
                </Typography>
              </Box>
            </>
          )}

          {/* Step 2: Story Preview */}
          {step === 'preview' && foundStory && (
            <>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                Great! We found the story. Review the details below and click "Join Story" to become a collaborator.
              </Typography>

              <Card
                elevation={0}
                sx={{
                  border: '2px solid',
                  borderColor: 'primary.main',
                  borderRadius: 3,
                  overflow: 'hidden',
                }}
              >
                {foundStory.imageUrl && (
                  <CardMedia
                    component="img"
                    height="200"
                    image={foundStory.imageUrl}
                    alt={foundStory.title}
                    sx={{ objectFit: 'cover' }}
                  />
                )}

                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                    {foundStory.title}
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                    <Chip
                      icon={foundStory.locked ? <LockIcon /> : <PublicIcon />}
                      label={foundStory.locked ? 'Private' : 'Public'}
                      size="small"
                      color={foundStory.locked ? 'error' : 'success'}
                    />
                    <Chip
                      icon={<MenuBookIcon />}
                      label={`${foundStory.chapters?.items?.length || 0} chapters`}
                      size="small"
                      variant="outlined"
                    />
                    <Chip
                      icon={<PeopleIcon />}
                      label={`${foundStory.users?.items?.length || 1} members`}
                      size="small"
                      variant="outlined"
                    />
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Story Creator
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2">
                        {foundStory.user?.name} {foundStory.user?.lastName}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Invite Code
                    </Typography>
                    <Typography variant="body2" sx={{ fontFamily: 'monospace', color: 'primary.main', fontWeight: 600 }}>
                      {formatInviteCode(foundStory.inviteCode)}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </>
          )}

          {/* Step 3: Joining */}
          {step === 'joining' && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <CircularProgress size={48} sx={{ mb: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Joining Story...
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Please wait while we add you to the story
              </Typography>
            </Box>
          )}

          {/* Step 4: Success */}
          {step === 'success' && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <CheckIcon
                sx={{
                  fontSize: 64,
                  color: 'success.main',
                  mb: 2,
                  p: 1,
                  borderRadius: '50%',
                  backgroundColor: 'success.light',
                }}
              />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Welcome to the Story!
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                You've successfully joined "{foundStory?.title}". You can now view chapters, add moments, and collaborate with other members.
              </Typography>

              <Alert severity="success" sx={{ borderRadius: 2 }}>
                {success}
              </Alert>
            </Box>
          )}

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              {error}
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 2 }}>
        {step === 'enter' && (
          <>
            <Button
              onClick={handleClose}
              variant="outlined"
              sx={{ borderRadius: 2, textTransform: 'none', px: 3 }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSearchStory}
              variant="contained"
              disabled={!inviteCode.trim() || searching}
              startIcon={searching ? <CircularProgress size={20} /> : <SearchIcon />}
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
              {searching ? 'Searching...' : 'Find Story'}
            </Button>
          </>
        )}

        {step === 'preview' && (
          <>
            <Button
              onClick={() => setStep('enter')}
              variant="outlined"
              sx={{ borderRadius: 2, textTransform: 'none', px: 3 }}
            >
              Back
            </Button>
            <Button
              onClick={handleJoinStory}
              variant="contained"
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : <GroupAddIcon />}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                px: 3,
                background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #047857 0%, #059669 100%)',
                },
              }}
            >
              Join Story
            </Button>
          </>
        )}

        {(step === 'joining' || step === 'success') && (
          <Button
            onClick={handleClose}
            variant="contained"
            fullWidth
            disabled={step === 'joining'}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              py: 1.5,
              background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
            }}
          >
            {step === 'joining' ? 'Joining...' : 'Done'}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}