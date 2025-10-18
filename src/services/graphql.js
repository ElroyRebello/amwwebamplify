import { ApolloClient, InMemoryCache, createHttpLink, from } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import { fetchAuthSession } from 'aws-amplify/auth';
import awsExports from '../aws-exports';

// Create the HTTP link to AppSync GraphQL endpoint
const httpLink = createHttpLink({
  uri: awsExports.aws_appsync_graphqlEndpoint,
});

// Auth link to add authorization headers
const authLink = setContext(async (_, { headers }) => {
  try {
    // Get the current user's authentication token
    const session = await fetchAuthSession();
    const token = session.tokens?.idToken?.toString();

    return {
      headers: {
        ...headers,
        Authorization: token || '', // Capital A, no "Bearer" prefix for Cognito User Pools
      },
    };
  } catch (error) {
    console.error('Error getting auth session:', error);
    // Log specific auth errors for debugging
    if (error.name === 'NotAuthorizedException' || error.message?.includes('Invalid login token')) {
      console.warn('Authentication failed - token may be expired or invalid');
    }
    return {
      headers: {
        ...headers,
      },
    };
  }
});

// Error link to handle GraphQL errors
const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) => {
      console.error(
        `GraphQL error: Message: ${message}, Location: ${locations}, Path: ${path}`
      );

      // Handle authentication errors
      if (message.includes('NotAuthorizedException') || message.includes('Invalid login token')) {
        console.warn('Authentication error detected. User may need to sign in again.');
      }
    });
  }

  if (networkError) {
    console.error('GraphQL network error:', networkError);

    // Handle network authentication errors
    if (networkError.statusCode === 401 || networkError.statusCode === 403) {
      console.warn('Network authentication error. User may need to sign in again.');
    }
  }
});

// Create Apollo Client
export const apolloClient = new ApolloClient({
  link: from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache({
    typePolicies: {
      User: {
        fields: {
          stories: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
        },
      },
      Story: {
        fields: {
          chapters: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
          users: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
        },
      },
      Chapter: {
        fields: {
          moments: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
        },
      },
      Moment: {
        fields: {
          answers: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
          taggedUsers: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all',
    },
    query: {
      errorPolicy: 'all',
    },
  },
});

// Helper function to generate invite codes
export const generateInviteCode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

// Helper function to format GraphQL errors
export const formatGraphQLError = (error) => {
  if (error.graphQLErrors && error.graphQLErrors.length > 0) {
    return error.graphQLErrors[0].message;
  }
  if (error.networkError) {
    return `Network error: ${error.networkError.message}`;
  }
  return error.message || 'An unknown error occurred';
};

// Helper function to get user ID from current session
export const getCurrentUserId = async () => {
  try {
    const session = await fetchAuthSession();
    if (!session.tokens?.idToken) {
      console.warn('No valid authentication token found');
      return null;
    }
    return session.tokens.idToken.payload?.sub || null;
  } catch (error) {
    console.error('Error getting current user ID:', error);
    // Check if it's an auth error and suggest re-login
    if (error.name === 'NotAuthorizedException' || error.message?.includes('Invalid login token')) {
      console.warn('Authentication token is invalid or expired. User may need to sign in again.');
    }
    return null;
  }
};

// Helper function to get current user attributes from Cognito
export const getCurrentUserAttributes = async () => {
  try {
    const session = await fetchAuthSession();
    if (!session.tokens?.idToken) {
      return null;
    }
    const payload = session.tokens.idToken.payload;
    return {
      id: payload.sub,
      email: payload.email,
      name: payload.given_name || payload.name || '',
      lastName: payload.family_name || '',
    };
  } catch (error) {
    console.error('Error getting current user attributes:', error);
    return null;
  }
};

export default apolloClient;