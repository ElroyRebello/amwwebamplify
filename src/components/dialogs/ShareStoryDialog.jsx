import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  IconButton,
  Button,
  Paper,
  Divider,
  TextField,
  InputAdornment,
  Chip,
  Alert,
  Tooltip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Avatar,
} from '@mui/material';
import {
  Close as CloseIcon,
  Share as ShareIcon,
  ContentCopy as ContentCopyIcon,
  Check as CheckIcon,
  Email as EmailIcon,
  Link as LinkIcon,
  QrCode as QrCodeIcon,
  People as PeopleIcon,
  WhatsApp,
  Facebook,
  Twitter,
  Telegram,
  Send as SendIcon,
} from '@mui/icons-material';

export default function ShareStoryDialog({ open, onClose, story }) {
  const [copied, setCopied] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [customMessage, setCustomMessage] = useState('');

  const shareUrl = `${window.location.origin}/stories/${story?.id}`;
  const inviteCode = story?.inviteCode;

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyInviteCode = () => {
    navigator.clipboard.writeText(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendEmail = () => {
    if (!emailInput.trim()) return;

    const subject = `Join my story: ${story?.title}`;
    const body = `${customMessage || `I'd love to share my story "${story?.title}" with you!`}

View the story: ${shareUrl}
Invite Code: ${inviteCode}

Join me in capturing and sharing memories together!`;

    const mailtoUrl = `mailto:${emailInput}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl);

    setEmailSent(true);
    setTimeout(() => setEmailSent(false), 3000);
  };

  const handleSocialShare = (platform) => {
    const text = `Check out my story "${story?.title}" - ${shareUrl}`;
    let url = '';

    switch (platform) {
      case 'whatsapp':
        url = `https://wa.me/?text=${encodeURIComponent(text)}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        break;
      case 'telegram':
        url = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(`Check out my story "${story?.title}"`)}`;
        break;
      default:
        return;
    }

    window.open(url, '_blank', 'width=600,height=400');
  };

  const handleClose = () => {
    setEmailInput('');
    setCustomMessage('');
    setCopied(false);
    setEmailSent(false);
    onClose();
  };

  if (!story) return null;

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
          <ShareIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Share Story
          </Typography>
        </Box>
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 0 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Story Info */}
          <Box
            sx={{
              p: 3,
              borderRadius: 2,
              backgroundColor: 'background.default',
              border: '1px solid #E2E8F0',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              {story.title}
            </Typography>
            {story.description && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {story.description}
              </Typography>
            )}
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Chip
                icon={<PeopleIcon />}
                label={`${story.chapters?.items?.length || 0} chapters`}
                size="small"
                variant="outlined"
              />
              <Chip
                label={story.locked ? 'Private' : 'Public'}
                size="small"
                color={story.locked ? 'error' : 'success'}
              />
            </Box>
          </Box>

          {/* Share Link */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <LinkIcon />
              Story Link
            </Typography>
            <Paper
              sx={{
                p: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                backgroundColor: 'background.default',
                border: '1px solid #E2E8F0',
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  flex: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  fontFamily: 'monospace',
                  backgroundColor: 'white',
                  p: 1,
                  borderRadius: 1,
                  border: '1px solid #E2E8F0',
                }}
              >
                {shareUrl}
              </Typography>
              <Tooltip title={copied ? 'Copied!' : 'Copy link'}>
                <IconButton onClick={handleCopyUrl} color="primary">
                  {copied ? <CheckIcon /> : <ContentCopyIcon />}
                </IconButton>
              </Tooltip>
            </Paper>
          </Box>

          {/* Invite Code */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <QrCodeIcon />
              Invite Code
            </Typography>
            <Paper
              sx={{
                p: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                backgroundColor: 'background.default',
                border: '1px solid #E2E8F0',
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  flex: 1,
                  fontWeight: 700,
                  letterSpacing: 2,
                  textAlign: 'center',
                  color: 'primary.main',
                  fontFamily: 'monospace',
                  backgroundColor: 'white',
                  p: 2,
                  borderRadius: 1,
                  border: '1px solid #E2E8F0',
                }}
              >
                {inviteCode}
              </Typography>
              <Tooltip title={copied ? 'Copied!' : 'Copy code'}>
                <IconButton onClick={handleCopyInviteCode} color="primary">
                  {copied ? <CheckIcon /> : <ContentCopyIcon />}
                </IconButton>
              </Tooltip>
            </Paper>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: 'center' }}>
              Share this code for quick access
            </Typography>
          </Box>

          <Divider />

          {/* Social Media Sharing */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Share on Social Media
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="outlined"
                startIcon={<WhatsApp />}
                onClick={() => handleSocialShare('whatsapp')}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  color: '#25D366',
                  borderColor: '#25D366',
                  '&:hover': {
                    backgroundColor: 'rgba(37, 211, 102, 0.1)',
                    borderColor: '#25D366',
                  },
                }}
              >
                WhatsApp
              </Button>
              <Button
                variant="outlined"
                startIcon={<Telegram />}
                onClick={() => handleSocialShare('telegram')}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  color: '#0088cc',
                  borderColor: '#0088cc',
                  '&:hover': {
                    backgroundColor: 'rgba(0, 136, 204, 0.1)',
                    borderColor: '#0088cc',
                  },
                }}
              >
                Telegram
              </Button>
              <Button
                variant="outlined"
                startIcon={<Facebook />}
                onClick={() => handleSocialShare('facebook')}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  color: '#1877F2',
                  borderColor: '#1877F2',
                  '&:hover': {
                    backgroundColor: 'rgba(24, 119, 242, 0.1)',
                    borderColor: '#1877F2',
                  },
                }}
              >
                Facebook
              </Button>
              <Button
                variant="outlined"
                startIcon={<Twitter />}
                onClick={() => handleSocialShare('twitter')}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  color: '#1DA1F2',
                  borderColor: '#1DA1F2',
                  '&:hover': {
                    backgroundColor: 'rgba(29, 161, 242, 0.1)',
                    borderColor: '#1DA1F2',
                  },
                }}
              >
                Twitter
              </Button>
            </Box>
          </Box>

          <Divider />

          {/* Email Sharing */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <EmailIcon />
              Invite via Email
            </Typography>

            <TextField
              label="Custom Message (Optional)"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              fullWidth
              multiline
              rows={2}
              placeholder="Add a personal message..."
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />

            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="Email Address"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                fullWidth
                placeholder="friend@example.com"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  },
                }}
              />
              <Button
                variant="contained"
                onClick={handleSendEmail}
                disabled={!emailInput.trim()}
                startIcon={<SendIcon />}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  minWidth: 120,
                  background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
                }}
              >
                Send
              </Button>
            </Box>

            {emailSent && (
              <Alert severity="success" sx={{ mt: 2, borderRadius: 2 }}>
                Email invitation opened in your default email client!
              </Alert>
            )}
          </Box>

          {/* Contributors */}
          {story.storyUsers?.items?.length > 0 && (
            <Box>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Current Contributors
              </Typography>
              <List sx={{ bgcolor: 'background.default', borderRadius: 2 }}>
                {story.storyUsers.items.map((contributor, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <Avatar sx={{ width: 32, height: 32 }}>
                        {contributor.name?.charAt(0) || 'U'}
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={contributor.name || 'Unknown User'}
                      secondary={contributor.email || 'No email'}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 2 }}>
        <Button
          onClick={handleClose}
          variant="contained"
          fullWidth
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            py: 1.5,
            background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
          }}
        >
          Done
        </Button>
      </DialogActions>
    </Dialog>
  );
}