import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Box, CircularProgress, Container, Typography } from '@mui/material';
import { GradientBackground } from '../../styles/theme';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading, user } = useAuth();

  console.log('ProtectedRoute - loading:', loading, 'isAuthenticated:', isAuthenticated, 'user:', user);

  if (loading) {
    return (
      <Box
        sx={{
          ...GradientBackground,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}
      >
        <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
          <CircularProgress
            size={60}
            sx={{
              color: 'white',
              mb: 3
            }}
          />
          <Typography variant="h5" sx={{ color: 'white', mb: 1 }}>
            A Moment With
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
            Loading your stories...
          </Typography>
        </Container>
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}