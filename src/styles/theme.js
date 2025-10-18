import { createTheme } from '@mui/material/styles';

// AMW Theme inspired by wireframes
export const amwTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#280A32', // Brand primary - very dark purple
      light: '#CE7CDE', // Brand secondary - light purple/pink
      dark: '#280A32', // Same as main for consistency
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#CE7CDE', // Brand light purple/pink
      light: '#E7E7E7', // Brand light gray
      dark: '#B5B5B5', // Brand medium gray
      contrastText: '#280A32',
    },
    background: {
      default: '#FFFFFF', // Clean white like wireframes
      paper: '#FFFFFF',
      gradient: '#280A32', // Solid brand primary instead of gradient
    },
    text: {
      primary: '#280A32', // Brand primary for text
      secondary: '#8CA1A3', // Brand blue-gray
      disabled: '#B5B5B5', // Brand medium gray
    },
    divider: '#E7E7E7', // Brand light gray
    success: {
      main: '#047BC1', // Use brand blue for success
      light: '#8CA1A3', // Brand blue-gray
      dark: '#280A32', // Brand primary
    },
    warning: {
      main: '#CE7CDE', // Brand light purple
      light: '#E7E7E7',
      dark: '#280A32',
    },
    error: {
      main: '#CE7CDE', // Use brand purple for error
      light: '#E7E7E7',
      dark: '#280A32',
    },
    info: {
      main: '#047BC1', // Brand blue
      light: '#8CA1A3', // Brand blue-gray
      dark: '#280A32', // Brand primary
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
    },
    h2: {
      fontWeight: 700,
      fontSize: '2rem',
      lineHeight: 1.3,
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.75rem',
      lineHeight: 1.3,
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
    },
    h6: {
      fontWeight: 600,
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    subtitle1: {
      fontWeight: 500,
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    subtitle2: {
      fontWeight: 500,
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    body1: {
      fontWeight: 400,
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontWeight: 400,
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    button: {
      fontWeight: 600,
      fontSize: '0.875rem',
      textTransform: 'none',
    },
    caption: {
      fontWeight: 400,
      fontSize: '0.75rem',
      lineHeight: 1.5,
    },
  },
  shape: {
    borderRadius: 12, // Rounded corners like in wireframes
  },
  spacing: 8,
  shadows: [
    'none',
    '0px 2px 4px rgba(0, 0, 0, 0.05)',
    '0px 4px 8px rgba(0, 0, 0, 0.08)',
    '0px 8px 16px rgba(0, 0, 0, 0.1)',
    '0px 12px 24px rgba(0, 0, 0, 0.12)',
    '0px 16px 32px rgba(0, 0, 0, 0.15)',
    '0px 20px 40px rgba(0, 0, 0, 0.18)',
    '0px 24px 48px rgba(0, 0, 0, 0.2)',
    '0px 28px 56px rgba(0, 0, 0, 0.22)',
    '0px 32px 64px rgba(0, 0, 0, 0.24)',
    // Continue with more shadow variations...
    '0px 36px 72px rgba(0, 0, 0, 0.26)',
    '0px 40px 80px rgba(0, 0, 0, 0.28)',
    '0px 44px 88px rgba(0, 0, 0, 0.3)',
    '0px 48px 96px rgba(0, 0, 0, 0.32)',
    '0px 52px 104px rgba(0, 0, 0, 0.34)',
    '0px 56px 112px rgba(0, 0, 0, 0.36)',
    '0px 60px 120px rgba(0, 0, 0, 0.38)',
    '0px 64px 128px rgba(0, 0, 0, 0.4)',
    '0px 68px 136px rgba(0, 0, 0, 0.42)',
    '0px 72px 144px rgba(0, 0, 0, 0.44)',
    '0px 76px 152px rgba(0, 0, 0, 0.46)',
    '0px 80px 160px rgba(0, 0, 0, 0.48)',
    '0px 84px 168px rgba(0, 0, 0, 0.5)',
    '0px 88px 176px rgba(0, 0, 0, 0.52)',
    '0px 92px 184px rgba(0, 0, 0, 0.54)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 600,
          padding: '12px 24px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 4px 12px rgba(40, 10, 50, 0.3)', // Brand primary shadow
          },
        },
        containedPrimary: {
          backgroundColor: '#CE7CDE',
          color: '#FFFFFF',
          borderRadius: 16,
          '&:hover': {
            backgroundColor: '#E8B3E8',
            color: '#280A32',
          },
        },
        outlinedPrimary: {
          borderColor: '#280A32',
          color: '#280A32',
          borderWidth: 2,
          borderRadius: 16,
          '&:hover': {
            borderColor: '#280A32',
            backgroundColor: 'rgba(40, 10, 50, 0.04)',
            borderWidth: 2,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.08)',
          border: '1px solid #F1F5F9',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0px 12px 32px rgba(0, 0, 0, 0.12)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 16,
            backgroundColor: '#FFFFFF',
            '& fieldset': {
              borderColor: '#E2E8F0',
            },
            '&:hover fieldset': {
              borderColor: '#CE7CDE',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#CE7CDE',
              borderWidth: 2,
            },
          },
          '& .MuiInputLabel-root': {
            backgroundColor: 'transparent',
            paddingLeft: '4px',
            paddingRight: '4px',
            '&.Mui-focused': {
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(8px)',
              padding: '0 8px',
              marginLeft: '-4px',
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#280A32', // Solid brand primary
          boxShadow: '0px 4px 20px rgba(40, 10, 50, 0.2)', // Brand shadow
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#FFFFFF',
          borderRight: '1px solid #F1F5F9',
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: {
          backgroundColor: '#CE7CDE',
          color: '#FFFFFF',
          boxShadow: '0px 8px 24px rgba(206, 124, 222, 0.4)',
          '&:hover': {
            backgroundColor: '#E8B3E8',
            color: '#280A32',
            boxShadow: '0px 12px 32px rgba(206, 124, 222, 0.5)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
        },
        colorPrimary: {
          backgroundColor: '#E7E7E7', // Brand light gray
          color: '#280A32', // Brand primary
        },
      },
    },
  },
});

// Custom styled components - Brand compliant
export const GradientBackground = {
  backgroundColor: '#280A32', // Solid brand primary - clean like wireframes
  minHeight: '100vh',
};

export const StoryCard = {
  borderRadius: 16,
  overflow: 'hidden',
  transition: 'all 0.3s ease-in-out',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0px 16px 40px rgba(0, 0, 0, 0.15)',
  },
};

export const ProfileAvatar = {
  width: 80,
  height: 80,
  border: '4px solid #FFFFFF',
  boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
};