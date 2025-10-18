import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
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
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import { Email, Lock } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { GradientBackground } from '../../styles/theme';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const { forgotPassword, forgotPasswordSubmit } = useAuth();

  const steps = ['Enter Email', 'Enter Code', 'New Password'];

  const handleRequestCode = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    const result = await forgotPassword(email);
    if (result.success) {
      setStep(1);
      setSuccess('Verification code sent to your email!');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleResetPassword = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    const result = await forgotPasswordSubmit(email, code, newPassword);
    if (result.success) {
      setStep(2);
      setSuccess('Password reset successful! You can now sign in.');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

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
                Reset Password
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: '#8CA1A3' }}
              >
                We'll help you get back to your stories
              </Typography>
            </Box>
          </Fade>

          <Fade in timeout={1000} style={{ transitionDelay: '200ms' }}>
            <Card elevation={24} sx={{ borderRadius: 4, background: '#280A32' }}>
              <CardContent sx={{ p: 4 }}>
                <Stepper
                  activeStep={step}
                  sx={{
                    mb: 4,
                    '& .MuiStepLabel-label': {
                      color: 'rgba(255, 255, 255, 0.9)',
                      fontWeight: 500,
                    },
                    '& .MuiStepLabel-label.Mui-active': {
                      color: '#FFFFFF',
                      fontWeight: 600,
                    },
                    '& .MuiStepLabel-label.Mui-completed': {
                      color: '#CE7CDE',
                    },
                    '& .MuiStepIcon-root': {
                      color: 'rgba(255, 255, 255, 0.3)',
                    },
                    '& .MuiStepIcon-root.Mui-active': {
                      color: '#CE7CDE',
                    },
                    '& .MuiStepIcon-root.Mui-completed': {
                      color: '#CE7CDE',
                    },
                  }}
                >
                  {steps.map((label) => (
                    <Step key={label}>
                      <StepLabel>{label}</StepLabel>
                    </Step>
                  ))}
                </Stepper>

                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}

                {step === 0 && (
                  <Box component="form" onSubmit={handleRequestCode}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoFocus
                      sx={{
                        mb: 3,
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#FFFFFF',
                        },
                        '& .MuiInputLabel-root': {
                          color: '#280A32',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#280A32',
                        },
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                        },
                        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#CE7CDE',
                        },
                        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#CE7CDE',
                        },
                      }}
                    />
                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      disabled={loading}
                      startIcon={<Email />}
                      sx={{ py: 1.5, mb: 2 }}
                    >
                      {loading ? 'Sending...' : 'Send Reset Code'}
                    </Button>
                  </Box>
                )}

                {step === 1 && (
                  <Box component="form" onSubmit={handleResetPassword}>
                    <TextField
                      fullWidth
                      label="Verification Code"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      required
                      autoFocus
                      sx={{
                        mb: 2,
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#FFFFFF',
                        },
                        '& .MuiInputLabel-root': {
                          color: '#280A32',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#280A32',
                        },
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                        },
                        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#CE7CDE',
                        },
                        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#CE7CDE',
                        },
                      }}
                    />
                    <TextField
                      fullWidth
                      label="New Password"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      sx={{
                        mb: 2,
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#FFFFFF',
                        },
                        '& .MuiInputLabel-root': {
                          color: '#280A32',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#280A32',
                        },
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                        },
                        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#CE7CDE',
                        },
                        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#CE7CDE',
                        },
                      }}
                    />
                    <TextField
                      fullWidth
                      label="Confirm New Password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      sx={{
                        mb: 3,
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#FFFFFF',
                        },
                        '& .MuiInputLabel-root': {
                          color: '#280A32',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#280A32',
                        },
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                        },
                        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#CE7CDE',
                        },
                        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#CE7CDE',
                        },
                      }}
                    />
                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      disabled={loading}
                      startIcon={<Lock />}
                      sx={{ py: 1.5, mb: 2 }}
                    >
                      {loading ? 'Resetting...' : 'Reset Password'}
                    </Button>
                  </Box>
                )}

                {step === 2 && (
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ mb: 2, color: 'success.main' }}>
                      Password Reset Complete!
                    </Typography>
                    <Button
                      component={RouterLink}
                      to="/signin"
                      variant="contained"
                      sx={{ py: 1.5 }}
                    >
                      Continue to Sign In
                    </Button>
                  </Box>
                )}

                <Box sx={{ textAlign: 'center', mt: 3 }}>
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