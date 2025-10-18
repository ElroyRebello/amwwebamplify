import { createContext, useContext, useEffect, useState } from 'react';
import { Amplify } from 'aws-amplify';
import { signIn, signUp, signOut, confirmSignUp, resetPassword, confirmResetPassword, getCurrentUser, fetchAuthSession } from 'aws-amplify/auth';
import { Hub } from 'aws-amplify/utils';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkUser();

    const unsubscribe = Hub.listen('auth', ({ payload: { event, data } }) => {
      switch (event) {
        case 'signIn':
        case 'cognitoHostedUI':
          console.log('User signed in');
          checkUser();
          break;
        case 'signOut':
          console.log('User signed out');
          setUser(null);
          setIsAuthenticated(false);
          break;
        case 'signUp':
          console.log('User signed up');
          break;
        case 'signIn_failure':
        case 'signUp_failure':
          console.log('Sign in/up error:', data);
          break;
        default:
          break;
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  async function checkUser() {
    try {
      setLoading(true);
      console.log('checkUser - Starting authentication check...');
      const userData = await getCurrentUser();
      console.log('checkUser - Got user data:', userData);
      setUser(userData);
      setIsAuthenticated(true);
      console.log('User is authenticated:', userData);
    } catch (error) {
      console.log('User is not authenticated:', error.message);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
      console.log('checkUser - Loading complete. isAuthenticated:', user ? true : false);
    }
  }

  async function handleSignIn(email, password) {
    try {
      console.log('Attempting to sign in with email:', email);
      const result = await signIn({ username: email, password });
      console.log('Sign in successful:', result);

      // Wait a moment for AWS to update the session
      await new Promise(resolve => setTimeout(resolve, 500));

      // Force check user after successful sign in
      await checkUser();

      return { success: true, user: result };
    } catch (error) {
      console.error('Sign in error:', error);
      return { success: false, error: error.message };
    }
  }

  async function handleSignUp(email, password, firstName, lastName) {
    try {
      const result = await signUp({
        username: email,
        password,
        options: {
          userAttributes: {
            email,
            given_name: firstName,  // Cognito standard attribute for first name
            family_name: lastName,  // Cognito standard attribute for last name
            name: `${firstName} ${lastName}`,  // Full name
          },
        },
      });
      return { success: true, user: result, firstName, lastName };
    } catch (error) {
      console.error('Sign up error:', error);
      return { success: false, error: error.message };
    }
  }

  async function handleConfirmSignUp(username, code) {
    try {
      await confirmSignUp({ username, confirmationCode: code });
      return { success: true };
    } catch (error) {
      console.error('Confirm sign up error:', error);
      return { success: false, error: error.message };
    }
  }

  async function forgotPassword(email) {
    try {
      await resetPassword({ username: email });
      return { success: true };
    } catch (error) {
      console.error('Forgot password error:', error);
      return { success: false, error: error.message };
    }
  }

  async function forgotPasswordSubmit(email, code, newPassword) {
    try {
      await confirmResetPassword({ username: email, confirmationCode: code, newPassword });
      return { success: true };
    } catch (error) {
      console.error('Forgot password submit error:', error);
      return { success: false, error: error.message };
    }
  }

  async function handleSignOut() {
    try {
      await signOut();
      setUser(null);
      setIsAuthenticated(false);
      return { success: true };
    } catch (error) {
      console.error('Sign out error:', error);
      return { success: false, error: error.message };
    }
  }

  async function getUser() {
    try {
      const user = await getCurrentUser();
      return user;
    } catch (error) {
      return null;
    }
  }

  const value = {
    user,
    loading,
    isAuthenticated,
    signIn: handleSignIn,
    signUp: handleSignUp,
    confirmSignUp: handleConfirmSignUp,
    forgotPassword,
    forgotPasswordSubmit,
    signOut: handleSignOut,
    getCurrentUser: getUser,
    checkUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};