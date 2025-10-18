import { useState } from 'react';
import { useLocation, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Link,
  Alert,
  Fade,
  Paper,
} from '@mui/material';
import { CheckCircle, Email } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { GradientBackground } from '../../styles/theme';

export default function ConfirmSignUp() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { confirmSignUp } = useAuth();

  const email = location.state?.email || '';
  const firstName = location.state?.firstName || '';

  const handleConfirm = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    if (!code) {
      setError('Please enter the verification code');
      setLoading(false);
      return;
    }

    const result = await confirmSignUp(email, code);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        navigate('/signin', { replace: true });
      }, 2000);
    } else {
      // Check if user is already confirmed
      if (result.error?.includes('already') || result.error?.includes('confirmed')) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/signin', { replace: true });
        }, 2000);
      } else {
        setError(result.error);
      }
    }
    setLoading(false);
  };

  if (success) {
    return (
      <Box
        sx={{
          backgroundColor: '#FFFFFF',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: '500px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
            <Card elevation={24} sx={{ borderRadius: 4, background: '#280A32' }}>
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
                <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>
                  Welcome to A Moment With!
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
                  Your account has been successfully verified. Redirecting you to sign in...
                </Typography>
              </CardContent>
            </Card>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        backgroundColor: '#FFFFFF',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '500px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          py: 3,
        }}
      >
          <Fade in timeout={800}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  mb: 3,
                }}
              >
                <img
                  src="/logo.png"
                  alt="A Moment With Logo"
                  style={{ width: 80, height: 80 }}
                />
              </Box>
              <Typography
                variant="h4"
                sx={{ color: '#280A32', fontWeight: 700, mb: 1 }}
              >
                Check Your Email
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: '#8CA1A3' }}
              >
                We've sent a verification code to {email}
              </Typography>
            </Box>
          </Fade>

          <Fade in timeout={1000} style={{ transitionDelay: '200ms' }}>
            <Card
              elevation={24}
              sx={{
                borderRadius: 4,
                background: 'rgba(40, 10, 50, 0.85)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(206, 124, 222, 0.2)',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ textAlign: 'center', mb: 1, fontWeight: 600, color: '#FFFFFF' }}>
                  Welcome, {firstName}!
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ textAlign: 'center', mb: 3, color: 'rgba(255, 255, 255, 0.7)' }}
                >
                  Please enter the 6-digit code to verify your account
                </Typography>

                {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

                <Box component="form" onSubmit={handleConfirm}>
                  <TextField
                    fullWidth
                    label="Verification Code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="123456"
                    required
                    autoFocus
                    inputProps={{
                      maxLength: 6,
                      style: { textAlign: 'center', fontSize: '1.5rem', letterSpacing: '0.5rem' }
                    }}
                    sx={{
                      mb: 3,
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)',
                      },
                      '& .MuiInputLabel-root': {
                        color: '#CE7CDE',
                        fontWeight: 600,
                      },
                      '& .MuiInputLabel-root.Mui-focused': {
                        color: '#CE7CDE',
                      },
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(206, 124, 222, 0.3)',
                      },
                      '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#CE7CDE',
                      },
                      '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#CE7CDE',
                        borderWidth: 2,
                      },
                    }}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    disabled={loading || !code}
                    sx={{ py: 1.5, fontSize: '1.1rem', fontWeight: 600, mb: 3 }}
                  >
                    {loading ? 'Verifying...' : 'Verify Account'}
                  </Button>
                </Box>

                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                    Didn't receive the code?
                  </Typography>
                  <Link href="#" sx={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: 500, '&:hover': { color: '#CE7CDE' } }}>
                    Resend verification code
                  </Link>
                </Box>

                <Box sx={{ textAlign: 'center', mt: 3, pt: 2, borderTop: '1px solid #E2E8F0' }}>
                  <Link component={RouterLink} to="/signin" sx={{ color: 'rgba(255, 255, 255, 0.9)', '&:hover': { color: '#CE7CDE' } }}>
                    Back to Sign In
                  </Link>
                </Box>
              </CardContent>
            </Card>
          </Fade>
      </Box>
    </Box>
  );
}