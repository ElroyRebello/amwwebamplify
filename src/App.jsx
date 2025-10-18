import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { ApolloProvider } from '@apollo/client/react';
import { amwTheme } from './styles/theme';
import { AuthProvider } from './contexts/AuthContext';
import { ImageCacheProvider } from './contexts/ImageCacheContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { apolloClient } from './services/graphql';

// Auth Pages
import SignIn from './pages/auth/SignIn';
import SignUp from './pages/auth/SignUp';
import ForgotPassword from './pages/auth/ForgotPassword';
import ConfirmSignUp from './pages/auth/ConfirmSignUp';

// Main App Pages
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Stories from './pages/Stories';
import StoryDetail from './pages/StoryDetail';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <ThemeProvider theme={amwTheme}>
        <CssBaseline />
        <AuthProvider>
          <ImageCacheProvider>
          <Router>
            <Routes>
              {/* Auth Routes */}
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/confirm-signup" element={<ConfirmSignUp />} />

              {/* Protected App Routes */}
              <Route path="/" element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }>
                <Route index element={<Dashboard />} />
                <Route path="stories" element={<Stories />} />
                <Route path="stories/:id" element={<StoryDetail />} />
                <Route path="profile" element={<Profile />} />
                <Route path="settings" element={<Settings />} />
              </Route>

              {/* Catch all route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
          </ImageCacheProvider>
        </AuthProvider>
      </ThemeProvider>
    </ApolloProvider>
  );
}

export default App;
