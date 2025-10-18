import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Link,
  Alert,
  IconButton,
  InputAdornment,
  Fade,
  Paper,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  ArrowForward,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { GradientBackground } from '../../styles/theme';

export default function SignIn() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleInputChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    const result = await signIn(formData.email, formData.password);

    if (result.success) {
      console.log('Sign in successful, navigating to dashboard...');
      navigate('/', { replace: true });
    } else {
      console.error('Sign in failed:', result.error);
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
          {/* Header */}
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
                variant="h3"
                sx={{
                  color: '#280A32',
                  fontWeight: 700,
                  mb: 1,
                }}
              >
                A Moment With
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: '#8CA1A3',
                  fontWeight: 400,
                }}
              >
                Capture and share your stories
              </Typography>
            </Box>
          </Fade>

          {/* Sign In Card */}
          <Fade in timeout={1000} style={{ transitionDelay: '200ms' }}>
            <Card
              elevation={24}
              sx={{
                borderRadius: 4,
                overflow: 'visible',
                background: '#280A32',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h4"
                  sx={{
                    textAlign: 'center',
                    mb: 1,
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  Welcome Back
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    textAlign: 'center',
                    mb: 3,
                    color: 'rgba(255, 255, 255, 0.8)',
                  }}
                >
                  Sign in to continue your storytelling journey
                </Typography>

                {error && (
                  <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                    {error}
                  </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange('email')}
                    margin="normal"
                    required
                    autoComplete="email"
                    autoFocus
                    sx={{
                      mb: 2,
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#FFFFFF',
                        borderRadius: '16px',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 25px rgba(206, 124, 222, 0.3)',
                        },
                      },
                      '& .MuiInputLabel-root': {
                        color: '#280A32',
                        transition: 'all 0.2s ease',
                      },
                      '& .MuiInputLabel-root.Mui-focused': {
                        color: '#280A32',
                        backgroundColor: '#280A32',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        padding: '0 8px',
                        borderRadius: '4px',
                        marginLeft: '-4px',
                        boxShadow: '0 2px 8px rgba(40, 10, 50, 0.15)',
                      },
                      '& .MuiInputLabel-root.MuiInputLabel-shrink': {
                        backgroundColor: 'rgba(40, 10, 50, 0.92)',
                        color: '#FFFFFF',
                      },
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(255, 255, 255, 0.3)',
                        borderWidth: '2px',
                      },
                      '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#CE7CDE',
                      },
                      '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#CE7CDE',
                        borderWidth: '2px',
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleInputChange('password')}
                    margin="normal"
                    required
                    autoComplete="current-password"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            aria-label="toggle password visibility"
                            sx={{ color: '#280A32' }}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      mb: 3,
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#FFFFFF',
                        borderRadius: '16px',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 25px rgba(206, 124, 222, 0.3)',
                        },
                      },
                      '& .MuiInputLabel-root': {
                        color: '#280A32',
                        transition: 'all 0.2s ease',
                      },
                      '& .MuiInputLabel-root.Mui-focused': {
                        color: '#280A32',
                        backgroundColor: '#280A32',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        padding: '0 8px',
                        borderRadius: '4px',
                        marginLeft: '-4px',
                        boxShadow: '0 2px 8px rgba(40, 10, 50, 0.15)',
                      },
                      '& .MuiInputLabel-root.MuiInputLabel-shrink': {
                        backgroundColor: 'rgba(40, 10, 50, 0.92)',
                        color: '#FFFFFF',
                      },
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(255, 255, 255, 0.3)',
                        borderWidth: '2px',
                      },
                      '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#CE7CDE',
                      },
                      '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#CE7CDE',
                        borderWidth: '2px',
                      },
                    }}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    disabled={loading}
                    endIcon={!loading && <ArrowForward />}
                    sx={{
                      py: 1.5,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      mb: 3,
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                      },
                      '&:disabled': {
                        background: 'rgba(107, 70, 193, 0.6)',
                        color: 'white',
                      },
                    }}
                  >
                    {loading ? 'Signing In...' : 'Sign In'}
                  </Button>

                  <Box sx={{ textAlign: 'center' }}>
                    <Link
                      component={RouterLink}
                      to="/forgot-password"
                      sx={{
                        color: 'rgba(255, 255, 255, 0.9)',
                        textDecoration: 'none',
                        fontWeight: 500,
                        '&:hover': {
                          color: '#CE7CDE',
                          textDecoration: 'underline',
                        },
                      }}
                    >
                      Forgot your password?
                    </Link>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Fade>

          {/* Sign Up Link */}
          <Fade in timeout={1200} style={{ transitionDelay: '400ms' }}>
            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body1" sx={{ color: '#280A32' }}>
                Don't have an account?{' '}
                <Link
                  component={RouterLink}
                  to="/signup"
                  sx={{
                    color: '#280A32',
                    fontWeight: 600,
                    textDecoration: 'none',
                    borderBottom: '2px solid rgba(40, 10, 50, 0.3)',
                    pb: 0.5,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderBottomColor: '#280A32',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  Create one now
                </Link>
              </Typography>
            </Box>
          </Fade>
      </Box>
    </Box>
  );
}