import { gql } from '@apollo/client';
import { apolloClient, formatGraphQLError, getCurrentUserId, getCurrentUserAttributes } from './graphql';
import { updateUser, deleteUser, createUser } from '../graphql/mutations';
import { getUser, listUsers } from '../graphql/queries';
import imageUrlCache from './imageUrlCache';

// User Service Functions
export class UserService {
  // Get current user's profile data
  static async getCurrentUserProfile() {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        console.warn('No user ID available - user may not be authenticated');
        return {
          success: false,
          error: 'User not authenticated',
          user: null,
        };
      }

      console.log('Fetching profile for userId:', userId);

      const result = await apolloClient.query({
        query: gql(getUser),
        variables: { id: userId },
        fetchPolicy: 'network-only',  // Always fetch fresh data from network
        errorPolicy: 'all',
      });

      console.log('GraphQL result:', result);

      if (!result.data || !result.data.getUser) {
        console.warn('GraphQL query returned null data for user:', userId);
        return {
          success: false,
          error: 'User profile not found',
          user: null,
        };
      }

      return {
        success: true,
        user: result.data.getUser,
      };
    } catch (error) {
      console.error('Error fetching user profile:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
        user: null,
      };
    }
  }

  // Get a specific user by ID
  static async getUserById(userId) {
    try {
      if (!userId) {
        throw new Error('User ID is required');
      }

      const result = await apolloClient.query({
        query: gql(getUser),
        variables: { id: userId },
        fetchPolicy: 'network-only',  // Always fetch fresh data from network
        errorPolicy: 'all',
      });

      if (!result.data || !result.data.getUser) {
        console.warn('GraphQL query returned null data for user:', userId);
        return {
          success: false,
          error: 'User not found',
          user: null,
        };
      }

      return {
        success: true,
        user: result.data.getUser,
      };
    } catch (error) {
      console.error('Error fetching user:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
        user: null,
      };
    }
  }

  // Initialize user profile (create if doesn't exist)
  static async initializeUserProfile(userData = {}) {
    try {
      const userAttrs = await getCurrentUserAttributes();
      if (!userAttrs) {
        throw new Error('Could not get user attributes from Cognito');
      }

      console.log('Initializing user profile with attributes:', userAttrs);

      // Create user record from Cognito attributes
      const input = {
        id: userAttrs.id,
        name: userAttrs.name || 'Unknown',
        lastName: userAttrs.lastName || '',
        email: userAttrs.email,
        bio: userData.bio || '',
        funFacts: userData.funFacts || '',
        sharingMoments: userData.sharingMoments || '',
        isAccountProtected: userData.isAccountProtected !== undefined ? userData.isAccountProtected : true,
      };

      console.log('Creating user with input:', input);

      const result = await apolloClient.mutate({
        mutation: gql(createUser),
        variables: { input },
        update: (cache, { data: { createUser } }) => {
          cache.writeQuery({
            query: gql(getUser),
            variables: { id: userAttrs.id },
            data: {
              getUser: createUser,
            },
          });
        },
      });

      console.log('User profile created successfully:', result.data.createUser);
      return {
        success: true,
        user: result.data.createUser,
      };
    } catch (error) {
      console.error('Error initializing user profile:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
        user: null,
      };
    }
  }

  // Update current user's profile
  static async updateUserProfile(updates) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      // Handle image URL/key conversion if needed
      let processedUpdates = { ...updates };

      if (updates.imageKey && (!updates.imageUrl || !updates.imageUrl.startsWith('http'))) {
        try {
          const urlResult = await imageUrlCache.getImageUrl(updates.imageKey);
          processedUpdates.imageUrl = urlResult || updates.imageUrl;
          console.log('Generated URL for update:', processedUpdates.imageUrl);
        } catch (error) {
          console.warn('Failed to generate URL from key for update:', error);
        }
      }

      // Remove imageKey from updates as it's not a GraphQL field
      delete processedUpdates.imageKey;

      const input = {
        id: userId,
        ...processedUpdates,
      };

      console.log('Updating user profile with input:', input);

      const result = await apolloClient.mutate({
        mutation: gql(updateUser),
        variables: { input },
        // Update cache with new data
        update: (cache, { data: { updateUser } }) => {
          cache.writeQuery({
            query: gql(getUser),
            variables: { id: userId },
            data: {
              getUser: updateUser,
            },
          });
        },
      });

      console.log('User profile updated successfully:', result.data.updateUser);
      return {
        success: true,
        user: result.data.updateUser,
      };
    } catch (error) {
      console.error('Error updating user profile:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
        user: null,
      };
    }
  }

  // Delete current user's profile
  static async deleteUserProfile() {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const result = await apolloClient.mutate({
        mutation: gql(deleteUser),
        variables: { input: { id: userId } },
        // Remove from cache
        update: (cache) => {
          cache.evict({ id: `User:${userId}` });
          cache.gc();
        },
      });

      return {
        success: true,
        user: result.data.deleteUser,
      };
    } catch (error) {
      console.error('Error deleting user profile:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
      };
    }
  }

  // Search users (for tagging, sharing, etc.)
  static async searchUsers(searchTerm = '') {
    try {
      const result = await apolloClient.query({
        query: gql(listUsers),
        fetchPolicy: 'network-only',
        errorPolicy: 'all',
      });

      if (!result.data || !result.data.listUsers) {
        console.warn('GraphQL query returned null data for listUsers');
        return {
          success: false,
          error: 'Unable to search users',
          users: [],
        };
      }

      let users = result.data.listUsers.items || [];

      // Filter users by search term if provided
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        users = users.filter(user =>
          (user.name && user.name.toLowerCase().includes(term)) ||
          (user.lastName && user.lastName.toLowerCase().includes(term)) ||
          `${user.name} ${user.lastName}`.toLowerCase().includes(term)
        );
      }

      return {
        success: true,
        users: users,
      };
    } catch (error) {
      console.error('Error searching users:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
        users: [],
      };
    }
  }

  // Get user profile statistics
  static getUserStats(user) {
    // These would be calculated from relationships in a real implementation
    const stats = {
      storiesCreated: user.ownershipStories?.items?.length || 0,
      storiesParticipated: user.stories?.items?.length || 0,
      momentsTagged: user.taggedMoments?.items?.length || 0,
      relationships: user.relations?.items?.length || 0,
      hasEmergencyContact: !!user.emergency,
      accountProtected: user.isAccountProtected || false,
      memberSince: user.createdAt,
      lastUpdated: user.updatedAt,
    };

    return stats;
  }

  // Validate user profile data
  static validateProfileData(userData) {
    const errors = {};

    // Name validation
    if (!userData.name?.trim()) {
      errors.name = 'First name is required';
    } else if (userData.name.length > 50) {
      errors.name = 'First name must be 50 characters or less';
    }

    // Last name validation
    if (!userData.lastName?.trim()) {
      errors.lastName = 'Last name is required';
    } else if (userData.lastName.length > 50) {
      errors.lastName = 'Last name must be 50 characters or less';
    }

    // Bio validation
    if (userData.bio && userData.bio.length > 500) {
      errors.bio = 'Bio must be 500 characters or less';
    }

    // Fun facts validation
    if (userData.funFacts && userData.funFacts.length > 300) {
      errors.funFacts = 'Fun facts must be 300 characters or less';
    }

    // Sharing moments validation
    if (userData.sharingMoments && userData.sharingMoments.length > 300) {
      errors.sharingMoments = 'Sharing moments must be 300 characters or less';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }

  // Format user display name
  static getDisplayName(user) {
    if (!user) return 'Unknown User';

    const firstName = user.name?.trim() || '';
    const lastName = user.lastName?.trim() || '';

    if (firstName && lastName) {
      return `${firstName} ${lastName}`;
    } else if (firstName) {
      return firstName;
    } else if (lastName) {
      return lastName;
    } else {
      return 'Unknown User';
    }
  }

  // Get user initials for avatar
  static getUserInitials(user) {
    if (!user) return 'U';

    const firstName = user.name?.trim() || '';
    const lastName = user.lastName?.trim() || '';

    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName.charAt(0).toUpperCase();

    if (firstInitial && lastInitial) {
      return `${firstInitial}${lastInitial}`;
    } else if (firstInitial) {
      return firstInitial;
    } else if (lastInitial) {
      return lastInitial;
    } else {
      return 'U';
    }
  }
}

export default UserService;