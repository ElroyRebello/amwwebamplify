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
  Grid,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  PersonAdd,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { GradientBackground } from '../../styles/theme';

export default function SignUp() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const handleInputChange = (field) => (event) => {
    const value = field === 'acceptTerms' ? event.target.checked : event.target.value;
    setFormData({ ...formData, [field]: value });
    setError('');
  };

  const validateForm = () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.confirmPassword) {
      return 'Please fill in all fields';
    }

    if (formData.password.length < 8) {
      return 'Password must be at least 8 characters long';
    }

    if (formData.password !== formData.confirmPassword) {
      return 'Passwords do not match';
    }

    if (!formData.acceptTerms) {
      return 'Please accept the terms and conditions';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return 'Please enter a valid email address';
    }

    return null;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    const result = await signUp(
      formData.email,
      formData.password,
      formData.firstName,
      formData.lastName
    );

    if (result.success) {
      navigate('/confirm-signup', {
        state: {
          email: formData.email,
          firstName: formData.firstName
        }
      });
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
          maxWidth: '600px',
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
                Join A Moment With
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: '#8CA1A3',
                  fontWeight: 400,
                }}
              >
                Start your storytelling journey today
              </Typography>
            </Box>
          </Fade>

          {/* Sign Up Card */}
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
                  Create Account
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    textAlign: 'center',
                    mb: 3,
                    color: 'rgba(255, 255, 255, 0.8)',
                  }}
                >
                  Join thousands of storytellers worldwide
                </Typography>

                {error && (
                  <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                    {error}
                  </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="First Name"
                        value={formData.firstName}
                        onChange={handleInputChange('firstName')}
                        required
                        autoComplete="given-name"
                        autoFocus
                        sx={{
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
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Last Name"
                        value={formData.lastName}
                        onChange={handleInputChange('lastName')}
                        required
                        autoComplete="family-name"
                        sx={{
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
                    </Grid>
                  </Grid>

                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange('email')}
                    margin="normal"
                    required
                    autoComplete="email"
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
                    autoComplete="new-password"
                    helperText="Password must be at least 8 characters"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            sx={{ color: '#280A32' }}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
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
                      '& .MuiFormHelperText-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Confirm Password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={handleInputChange('confirmPassword')}
                    margin="normal"
                    required
                    autoComplete="new-password"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            edge="end"
                            sx={{ color: '#280A32' }}
                          >
                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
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

                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.acceptTerms}
                        onChange={handleInputChange('acceptTerms')}
                        color="primary"
                      />
                    }
                    label={
                      <Typography variant="body2" color="text.secondary">
                        I agree to the{' '}
                        <Link href="#" sx={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: 500, '&:hover': { color: '#CE7CDE' } }}>
                          Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link href="#" sx={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: 500, '&:hover': { color: '#CE7CDE' } }}>
                          Privacy Policy
                        </Link>
                      </Typography>
                    }
                    sx={{ mb: 3 }}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    disabled={loading}
                    startIcon={!loading && <PersonAdd />}
                    sx={{
                      py: 1.5,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      mb: 3,
                      '&:hover': {
                        transform: 'translateY(-2px)',
                      },
                      '&:disabled': {
                        background: 'rgba(107, 70, 193, 0.6)',
                        color: 'white',
                      },
                    }}
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Fade>

          {/* Sign In Link */}
          <Fade in timeout={1200} style={{ transitionDelay: '400ms' }}>
            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body1" sx={{ color: '#280A32' }}>
                Already have an account?{' '}
                <Link
                  component={RouterLink}
                  to="/signin"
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
                  Sign in here
                </Link>
              </Typography>
            </Box>
          </Fade>
      </Box>
    </Box>
  );
}