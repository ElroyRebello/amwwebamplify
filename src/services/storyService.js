import { gql } from '@apollo/client';
import { apolloClient, generateInviteCode, formatGraphQLError, getCurrentUserId } from './graphql';
import { createStory, updateStory, deleteStory, createChapter, updateChapter, deleteChapter, createMoment, deleteMoment, createStoryMember, updateStoryMember, deleteStoryMember, deleteQuestion, deleteSharedUrl } from '../graphql/mutations';
import { getStory, getChapter, listStories, storyMembersByUserIdAndStoryId } from '../graphql/queries';
import imageUrlCache from './imageUrlCache';

// Story Service Functions
export class StoryService {
  // Get all stories for the current user
  static async getUserStories() {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        console.warn('No user ID available - user may not be authenticated');
        return {
          success: true,
          stories: [],
        };
      }

      console.log('Fetching stories for userId:', userId);

      // Custom query to get StoryMembers with nested story data including chapter and moment items
      const getUserStoriesQuery = /* GraphQL */ `
        query StoryMembersByUserId($userId: ID!) {
          storyMembersByUserIdAndStoryId(userId: $userId) {
            items {
              id
              userId
              storyId
              role
              story {
                id
                title
                imageUrl
                inviteCode
                inviteCodeForOwner
                locked
                members {
                  items {
                    id
                    userId
                    role
                    user {
                      id
                      name
                      lastName
                      email
                      imageUrl
                      __typename
                    }
                    __typename
                  }
                  nextToken
                  __typename
                }
                chapters {
                  items {
                    id
                    title
                    imageUrl
                    order
                    isDefault
                    moments {
                      items {
                        id
                        title
                        imageUrl
                        timestamp
                        __typename
                      }
                      nextToken
                      __typename
                    }
                    __typename
                  }
                  nextToken
                  __typename
                }
                createdAt
                updatedAt
                owner
                __typename
              }
              createdAt
              updatedAt
              __typename
            }
            nextToken
            __typename
          }
        }
      `;

      const result = await apolloClient.query({
        query: gql(getUserStoriesQuery),
        variables: { userId },
        fetchPolicy: 'network-only', // Always fetch fresh data from network
        errorPolicy: 'all', // Return partial data even if there are errors
      });

      console.log('GraphQL result:', result);

      // Handle null or undefined data
      if (!result.data) {
        console.warn('GraphQL query returned null data');
        return {
          success: true,
          stories: [],
        };
      }

      // Handle case where storyMembersByUserIdAndStoryId is null (no stories for user)
      const membersData = result.data.storyMembersByUserIdAndStoryId;
      if (!membersData) {
        console.log('No stories found for user - storyMembersByUserIdAndStoryId is null');
        return {
          success: true,
          stories: [],
        };
      }

      // Extract stories from member records
      const stories = (membersData.items || [])
        .map(member => member.story)
        .filter(story => story != null); // Filter out any null stories

      return {
        success: true,
        stories: stories,
      };
    } catch (error) {
      console.error('Error fetching user stories:', error);
      console.error('Error details:', {
        message: error.message,
        graphQLErrors: error.graphQLErrors,
        networkError: error.networkError,
      });
      return {
        success: false,
        error: formatGraphQLError(error),
        stories: [],
      };
    }
  }

  // Get a specific story by ID
  static async getStoryById(storyId) {
    try {
      if (!storyId) {
        throw new Error('Story ID is required');
      }

      const result = await apolloClient.query({
        query: gql(getStory),
        variables: { id: storyId },
        fetchPolicy: 'network-only', // Get fresh data from network
        errorPolicy: 'all',
      });

      // Handle null data
      if (!result.data || !result.data.getStory) {
        console.warn('GraphQL query returned null data for story:', storyId);
        console.warn('Full result:', result);
        console.warn('GraphQL errors:', result.errors);
        console.warn('Network error:', result.error);
        return {
          success: false,
          error: result.errors?.[0]?.message || result.error?.message || 'Story not found',
          story: null,
        };
      }

      console.log('Story fetched successfully:', result.data.getStory);
      return {
        success: true,
        story: result.data.getStory,
      };
    } catch (error) {
      console.error('Error fetching story:', error);
      console.error('Error details:', {
        message: error.message,
        graphQLErrors: error.graphQLErrors,
        networkError: error.networkError,
      });
      return {
        success: false,
        error: formatGraphQLError(error),
        story: null,
      };
    }
  }

  // Create a new story
  static async createStory(storyData) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      // If we have an S3 key but no URL, generate the URL
      let imageUrl = storyData.imageUrl || null;

      // If we have an S3 key but the imageUrl looks like a key (no http), convert it to URL
      if (storyData.imageKey && (!imageUrl || !imageUrl.startsWith('http'))) {
        console.log('Generating URL from S3 key:', storyData.imageKey);
        try {
          const urlResult = await imageUrlCache.getImageUrl(storyData.imageKey);
          imageUrl = urlResult || null;
          console.log('Generated URL:', imageUrl);
        } catch (error) {
          console.warn('Failed to generate URL from key:', error);
          // Keep the existing imageUrl if URL generation fails
        }
      }

      const input = {
        title: storyData.title,
        imageUrl: imageUrl,
        inviteCode: generateInviteCode(),
        locked: storyData.locked || false,
      };

      console.log('Creating story with input:', input);
      console.log('Original story data:', storyData);

      const result = await apolloClient.mutate({
        mutation: gql(createStory),
        variables: { input },
      });

      const createdStory = result.data.createStory;
      console.log('Story created successfully:', createdStory);

      // Create StoryMember record to link the user to the story
      try {
        const memberInput = {
          userId: userId,
          storyId: createdStory.id,
          role: 'owner',
        };

        await apolloClient.mutate({
          mutation: gql(createStoryMember),
          variables: { input: memberInput },
        });

        console.log('StoryMember created successfully for owner');
      } catch (memberError) {
        console.error('Error creating StoryMember:', memberError);
        // Continue even if member creation fails - story was created
      }

      return {
        success: true,
        story: createdStory,
      };
    } catch (error) {
      console.error('Error creating story:', error);
      console.error('Error details:', {
        message: error.message,
        graphQLErrors: error.graphQLErrors,
        networkError: error.networkError,
        extraInfo: error.extraInfo,
      });
      return {
        success: false,
        error: formatGraphQLError(error),
        story: null,
      };
    }
  }

  // Update an existing story
  static async updateStory(storyId, updates) {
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
        } catch (error) {
          console.warn('Failed to generate URL from key for update:', error);
        }
      }

      // Remove imageKey from updates as it's not a GraphQL field
      delete processedUpdates.imageKey;

      const input = {
        id: storyId,
        ...processedUpdates,
      };

      console.log('Updating story with input:', input);

      const result = await apolloClient.mutate({
        mutation: gql(updateStory),
        variables: { input },
        refetchQueries: [
          {
            query: gql(getStory),
            variables: { id: storyId },
          },
        ],
        awaitRefetchQueries: true,
      });

      console.log('Story updated successfully:', result.data.updateStory);

      return {
        success: true,
        story: result.data.updateStory,
      };
    } catch (error) {
      console.error('Error updating story:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
        story: null,
      };
    }
  }

  // Delete a story with cascade deletion of all related records
  static async deleteStory(storyId) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      console.log('Starting cascade deletion for story:', storyId);

      // Step 1: Fetch the complete story with all related data
      const storyResult = await apolloClient.query({
        query: gql(getStory),
        variables: { id: storyId },
        fetchPolicy: 'network-only',
      });

      if (!storyResult.data || !storyResult.data.getStory) {
        throw new Error('Story not found');
      }

      const story = storyResult.data.getStory;
      const chapters = story.chapters?.items || [];
      const storyMembers = story.members?.items || [];

      console.log(`Story has ${chapters.length} chapters and ${storyMembers.length} member relationships`);

      // Step 2: Delete all moments, questions, and sharedUrls from all chapters
      let deletedMomentsCount = 0;
      let failedMomentsCount = 0;
      let deletedQuestionsCount = 0;
      let deletedSharedUrlsCount = 0;

      for (const chapter of chapters) {
        const moments = chapter.moments?.items || [];
        const questions = chapter.questions?.items || [];
        const sharedUrls = chapter.sharedUrl?.items || [];

        console.log(`Chapter ${chapter.id} has ${moments.length} moments, ${questions.length} questions, ${sharedUrls.length} shared URLs`);

        // Delete moments
        for (const moment of moments) {
          try {
            console.log(`Deleting moment ${moment.id}`);
            await apolloClient.mutate({
              mutation: gql(deleteMoment),
              variables: { input: { id: moment.id } },
            });
            deletedMomentsCount++;
            console.log(`Successfully deleted moment ${moment.id}`);
          } catch (err) {
            // Log but continue - moment might be owned by another user
            console.warn(`Failed to delete moment ${moment.id}:`, err.message);
            failedMomentsCount++;
            // Continue with deletion even if some moments fail
          }
        }

        // Delete questions
        for (const question of questions) {
          try {
            console.log(`Deleting question ${question.id}`);
            await apolloClient.mutate({
              mutation: gql(deleteQuestion),
              variables: { input: { id: question.id } },
            });
            deletedQuestionsCount++;
            console.log(`Successfully deleted question ${question.id}`);
          } catch (err) {
            console.warn(`Failed to delete question ${question.id}:`, err.message);
          }
        }

        // Delete shared URLs
        for (const sharedUrl of sharedUrls) {
          try {
            console.log(`Deleting shared URL ${sharedUrl.id}`);
            await apolloClient.mutate({
              mutation: gql(deleteSharedUrl),
              variables: { input: { id: sharedUrl.id } },
            });
            deletedSharedUrlsCount++;
            console.log(`Successfully deleted shared URL ${sharedUrl.id}`);
          } catch (err) {
            console.warn(`Failed to delete shared URL ${sharedUrl.id}:`, err.message);
          }
        }
      }

      console.log(`Deleted ${deletedMomentsCount} moments (${failedMomentsCount} failed), ${deletedQuestionsCount} questions, ${deletedSharedUrlsCount} shared URLs`);

      // Step 3: Delete all chapters using simplified mutation without story data
      let deletedChaptersCount = 0;

      // Use simplified mutation to avoid null story field errors
      const deleteChapterSimple = /* GraphQL */ `
        mutation DeleteChapter($input: DeleteChapterInput!) {
          deleteChapter(input: $input) {
            id
            title
            imageUrl
            order
            isDefault
            storyId
            createdAt
            updatedAt
            __typename
          }
        }
      `;

      for (const chapter of chapters) {
        try {
          console.log(`Deleting chapter ${chapter.id}`);
          await apolloClient.mutate({
            mutation: gql(deleteChapterSimple),
            variables: { input: { id: chapter.id } },
          });
          deletedChaptersCount++;
          console.log(`Successfully deleted chapter ${chapter.id}`);
        } catch (err) {
          console.error(`Failed to delete chapter ${chapter.id}:`, err);
          throw new Error(`Failed to delete chapter: ${formatGraphQLError(err)}`);
        }
      }

      console.log(`Deleted ${deletedChaptersCount} chapters`);

      // Step 4: Delete all StoryMember join table entries
      let deletedMembersCount = 0;
      for (const storyMember of storyMembers) {
        try {
          console.log(`Deleting story member relationship ${storyMember.id}`);
          await apolloClient.mutate({
            mutation: gql(deleteStoryMember),
            variables: { input: { id: storyMember.id } },
          });
          deletedMembersCount++;
          console.log(`Successfully deleted story member relationship ${storyMember.id}`);
        } catch (err) {
          // Log but continue - these are just join table entries
          console.warn(`Failed to delete story member ${storyMember.id}:`, err.message);
        }
      }

      console.log(`Deleted ${deletedMembersCount} story member relationships`);

      // Step 5: Finally, delete the story itself
      console.log('Deleting story:', storyId);
      const result = await apolloClient.mutate({
        mutation: gql(deleteStory),
        variables: { input: { id: storyId } },
        update: (cache) => {
          // Evict all related items from cache
          cache.evict({ id: `Story:${storyId}` });
          chapters.forEach(chapter => {
            cache.evict({ id: `Chapter:${chapter.id}` });
            const moments = chapter.moments?.items || [];
            moments.forEach(moment => {
              cache.evict({ id: `Moment:${moment.id}` });
            });
          });
          storyMembers.forEach(sm => {
            cache.evict({ id: `StoryMember:${sm.id}` });
          });
          cache.gc();
        },
      });

      console.log('Story deleted successfully');
      console.log(`Summary: Deleted ${deletedChaptersCount} chapters, ${deletedMomentsCount} moments, ${deletedMembersCount} member relationships`);

      return {
        success: true,
        story: result.data.deleteStory,
        deletedCounts: {
          chapters: deletedChaptersCount,
          moments: deletedMomentsCount,
          memberRelationships: deletedMembersCount,
        },
      };
    } catch (error) {
      console.error('Error deleting story:', error);
      console.error('Error details:', {
        message: error.message,
        graphQLErrors: error.graphQLErrors,
        networkError: error.networkError,
      });
      return {
        success: false,
        error: formatGraphQLError(error),
      };
    }
  }

  // Add a chapter to a story
  static async createChapter(storyId, chapterData) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      // Generate signed URL from S3 key
      let imageUrl = null;
      if (chapterData.imageKey) {
        try {
          imageUrl = await imageUrlCache.getImageUrl(chapterData.imageKey);
          console.log('Generated signed URL for chapter:', imageUrl);
        } catch (error) {
          console.warn('Failed to generate URL from key for chapter:', error);
        }
      }

      const input = {
        title: chapterData.title,
        imageUrl: imageUrl, // Store signed URL (will be refreshed by cache on read)
        order: chapterData.order || 1,
        storyId: storyId,
      };

      // Use simplified mutation without nested story to avoid auth issues
      const createChapterSimple = /* GraphQL */ `
        mutation CreateChapter($input: CreateChapterInput!) {
          createChapter(input: $input) {
            id
            title
            imageUrl
            order
            isDefault
            storyId
            createdAt
            updatedAt
            __typename
          }
        }
      `;

      const result = await apolloClient.mutate({
        mutation: gql(createChapterSimple),
        variables: { input },
        // Refetch the story to update cache with new chapter
        refetchQueries: [
          {
            query: gql(getStory),
            variables: { id: storyId },
          },
        ],
        awaitRefetchQueries: true,
        // Force update the cache
        update: (cache, { data: { createChapter } }) => {
          console.log('Updating Apollo cache with new chapter:', createChapter);
          try {
            // Read existing story from cache
            const existingStory = cache.readQuery({
              query: gql(getStory),
              variables: { id: storyId },
            });

            if (existingStory && existingStory.getStory) {
              // Write back the story with the new chapter added
              cache.writeQuery({
                query: gql(getStory),
                variables: { id: storyId },
                data: {
                  getStory: {
                    ...existingStory.getStory,
                    chapters: {
                      ...existingStory.getStory.chapters,
                      items: [
                        ...(existingStory.getStory.chapters?.items || []),
                        createChapter,
                      ],
                    },
                  },
                },
              });
              console.log('Apollo cache updated successfully');
            }
          } catch (error) {
            console.warn('Failed to update cache manually:', error);
            // Not critical, refetchQueries will handle it
          }
        },
      });

      console.log('Chapter created successfully:', result.data.createChapter);

      return {
        success: true,
        chapter: result.data.createChapter,
      };
    } catch (error) {
      console.error('Error creating chapter:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
        chapter: null,
      };
    }
  }

  // Add a moment to a chapter
  static async createMoment(chapterId, momentData) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      // Generate signed URL from S3 key
      let imageUrl = null;
      if (momentData.imageKey) {
        try {
          imageUrl = await imageUrlCache.getImageUrl(momentData.imageKey);
          console.log('Generated signed URL for moment:', imageUrl);
        } catch (error) {
          console.warn('Failed to generate URL from key for moment:', error);
        }
      }

      // Note: Schema supports only ONE tagged user (taggedUserId), not multiple (taggedUserIds)
      const taggedUserId = momentData.taggedUserIds && momentData.taggedUserIds.length > 0
        ? momentData.taggedUserIds[0]
        : null;

      const input = {
        title: momentData.title,
        description: momentData.description || '',
        mediaId: momentData.imageKey || null, // Store S3 key in mediaId
        imageUrl: imageUrl, // Store signed URL (will be refreshed by cache on read)
        order: momentData.order || 1,
        chapterId: chapterId,
        userId: userId,
        taggedUserId: taggedUserId,  // Schema has taggedUserId (singular), not taggedUserIds (plural)
        timestamp: momentData.timestamp || Date.now(),
      };

      console.log('Creating moment with input:', input);

      // Fetch chapter details to get storyId for refetch
      let storyId = null;
      try {
        const chapterResult = await apolloClient.query({
          query: gql(getChapter),
          variables: { id: chapterId },
          fetchPolicy: 'network-only',
        });
        storyId = chapterResult.data?.getChapter?.storyId;
      } catch (err) {
        console.warn('Could not fetch chapter for storyId:', err);
      }

      const result = await apolloClient.mutate({
        mutation: gql(createMoment),
        variables: { input },
        // Refetch the chapter and story to update cache with new moment
        refetchQueries: storyId ? [
          {
            query: gql(getChapter),
            variables: { id: chapterId },
          },
          {
            query: gql(getStory),
            variables: { id: storyId },
          },
        ] : [
          {
            query: gql(getChapter),
            variables: { id: chapterId },
          },
        ],
        awaitRefetchQueries: true,
      });

      console.log('Moment created successfully:', result.data.createMoment);
      return {
        success: true,
        moment: result.data.createMoment,
      };
    } catch (error) {
      console.error('Error creating moment:', error);
      console.error('Error details:', {
        message: error.message,
        graphQLErrors: error.graphQLErrors,
        networkError: error.networkError,
      });
      return {
        success: false,
        error: formatGraphQLError(error),
        moment: null,
      };
    }
  }

  // Update an existing chapter
  static async updateChapter(chapterId, updates) {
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
        } catch (error) {
          console.warn('Failed to generate URL from key for chapter update:', error);
        }
      }

      // Remove imageKey from updates as it's not a GraphQL field
      delete processedUpdates.imageKey;

      const input = {
        id: chapterId,
        ...processedUpdates,
      };

      console.log('Updating chapter with input:', input);

      const result = await apolloClient.mutate({
        mutation: gql(updateChapter),
        variables: { input },
      });

      console.log('Chapter updated successfully:', result.data.updateChapter);
      return {
        success: true,
        chapter: result.data.updateChapter,
      };
    } catch (error) {
      console.error('Error updating chapter:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
        chapter: null,
      };
    }
  }

  // Delete a chapter with cascade deletion
  static async deleteChapter(chapterId) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      console.log('Starting chapter deletion for:', chapterId);

      // First, fetch the chapter to get all its moments
      const chapterResult = await apolloClient.query({
        query: gql(getChapter),
        variables: { id: chapterId },
        fetchPolicy: 'network-only',
      });

      if (!chapterResult.data || !chapterResult.data.getChapter) {
        throw new Error('Chapter not found');
      }

      const chapter = chapterResult.data.getChapter;
      const moments = chapter.moments?.items || [];
      const questions = chapter.questions?.items || [];
      const sharedUrls = chapter.sharedUrl?.items || [];

      console.log(`Found ${moments.length} moments, ${questions.length} questions, ${sharedUrls.length} shared URLs to delete`);

      // Delete all moments first (cascade delete)
      let deletedMomentsCount = 0;
      let failedMomentsCount = 0;

      for (const moment of moments) {
        try {
          console.log(`Deleting moment: ${moment.id}`);
          await apolloClient.mutate({
            mutation: gql(deleteMoment),
            variables: { input: { id: moment.id } },
          });
          deletedMomentsCount++;
          console.log(`Successfully deleted moment: ${moment.id}`);
        } catch (err) {
          // Log but continue - moment might be owned by another user
          // This can happen if the moment was created by a different contributor
          console.warn(`Failed to delete moment ${moment.id}:`, err.message);
          failedMomentsCount++;
          // Continue with deletion - we'll still try to delete the chapter
        }
      }

      console.log(`Deleted ${deletedMomentsCount} moments, ${failedMomentsCount} failed`);

      // Delete all questions
      let deletedQuestionsCount = 0;
      for (const question of questions) {
        try {
          console.log(`Deleting question: ${question.id}`);
          await apolloClient.mutate({
            mutation: gql(deleteQuestion),
            variables: { input: { id: question.id } },
          });
          deletedQuestionsCount++;
          console.log(`Successfully deleted question: ${question.id}`);
        } catch (err) {
          console.warn(`Failed to delete question ${question.id}:`, err.message);
        }
      }

      console.log(`Deleted ${deletedQuestionsCount} questions`);

      // Delete all shared URLs
      let deletedSharedUrlsCount = 0;
      for (const sharedUrl of sharedUrls) {
        try {
          console.log(`Deleting shared URL: ${sharedUrl.id}`);
          await apolloClient.mutate({
            mutation: gql(deleteSharedUrl),
            variables: { input: { id: sharedUrl.id } },
          });
          deletedSharedUrlsCount++;
          console.log(`Successfully deleted shared URL: ${sharedUrl.id}`);
        } catch (err) {
          console.warn(`Failed to delete shared URL ${sharedUrl.id}:`, err.message);
        }
      }

      console.log(`Deleted ${deletedSharedUrlsCount} shared URLs`);

      // Now delete the chapter using simplified mutation
      console.log('Deleting chapter:', chapterId);

      // Use simplified mutation without nested story to avoid auth issues
      const deleteChapterSimple = /* GraphQL */ `
        mutation DeleteChapter($input: DeleteChapterInput!) {
          deleteChapter(input: $input) {
            id
            title
            imageUrl
            order
            isDefault
            storyId
            createdAt
            updatedAt
            __typename
          }
        }
      `;

      const result = await apolloClient.mutate({
        mutation: gql(deleteChapterSimple),
        variables: { input: { id: chapterId } },
        update: (cache) => {
          // Remove the chapter and its moments from cache
          cache.evict({ id: `Chapter:${chapterId}` });
          moments.forEach(moment => {
            cache.evict({ id: `Moment:${moment.id}` });
          });
          cache.gc();
        },
      });

      console.log('Chapter deleted successfully');

      return {
        success: true,
        chapter: result.data.deleteChapter,
        deletedMomentsCount,
        failedMomentsCount,
      };
    } catch (error) {
      console.error('Error deleting chapter:', error);
      console.error('Error details:', {
        message: error.message,
        graphQLErrors: error.graphQLErrors,
        networkError: error.networkError,
      });
      return {
        success: false,
        error: formatGraphQLError(error),
      };
    }
  }

  // Reorder chapters by updating their order values
  static async reorderChapters(storyId, chapters) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      // Update all chapters with new order values
      const updatePromises = chapters.map((chapter, index) =>
        this.updateChapter(chapter.id, { order: index + 1 })
      );

      const results = await Promise.all(updatePromises);

      // Check if all updates were successful
      const failedUpdates = results.filter(result => !result.success);
      if (failedUpdates.length > 0) {
        console.error('Some chapter updates failed:', failedUpdates);
        return {
          success: false,
          error: 'Failed to update some chapters',
        };
      }

      return {
        success: true,
        chapters: results.map(result => result.chapter),
      };
    } catch (error) {
      console.error('Error reordering chapters:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
      };
    }
  }

  // Create multiple chapters from a template
  static async createChaptersFromTemplate(storyId, chaptersData) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const createdChapters = [];

      // Create chapters sequentially to maintain order
      for (const chapterData of chaptersData) {
        const result = await this.createChapter(storyId, chapterData);
        if (result.success) {
          createdChapters.push(result.chapter);
        } else {
          // If one fails, we could either continue or stop - let's continue but log the error
          console.error('Failed to create chapter:', chapterData, result.error);
        }
      }

      return {
        success: true,
        chapters: createdChapters,
        failedCount: chaptersData.length - createdChapters.length,
      };
    } catch (error) {
      console.error('Error creating chapters from template:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
        chapters: [],
      };
    }
  }

  // Get story statistics
  static getStoryStats(story) {
    const chapters = story.chapters?.items || [];
    const totalMoments = chapters.reduce(
      (total, chapter) => total + (chapter.moments?.items?.length || 0),
      0
    );
    const collaborators = story.users?.items?.length || 0;

    return {
      chaptersCount: chapters.length,
      momentsCount: totalMoments,
      collaboratorsCount: collaborators,
      lastUpdated: story.updatedAt,
    };
  }

  // Search stories by invite code
  static async findStoryByInviteCode(inviteCode) {
    try {
      if (!inviteCode) {
        throw new Error('Invite code is required');
      }

      const result = await apolloClient.query({
        query: gql(listStories),
        fetchPolicy: 'network-only',
        errorPolicy: 'all',
      });

      // Handle null data
      if (!result.data || !result.data.listStories) {
        console.warn('GraphQL query returned null data for listStories');
        return {
          success: false,
          error: 'Unable to search stories',
          story: null,
        };
      }

      const stories = result.data.listStories.items || [];
      const story = stories.find(
        (s) => s.inviteCode === inviteCode.toUpperCase()
      );

      return {
        success: true,
        story: story || null,
      };
    } catch (error) {
      console.error('Error finding story by invite code:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
        story: null,
      };
    }
  }

  // Join a story using invite code
  static async joinStory(storyId) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      // Check if user is already a member
      const storyResult = await this.getStoryById(storyId);
      if (!storyResult.success) {
        throw new Error('Story not found');
      }

      const story = storyResult.story;
      const isAlreadyMember = story.members?.items?.some(member => member.userId === userId);

      if (isAlreadyMember) {
        return {
          success: false,
          error: 'You are already a member of this story',
        };
      }

      // Add user to story
      const input = {
        storyId: storyId,
        userId: userId,
        role: 'contributor', // Default role for joined members
      };

      const result = await apolloClient.mutate({
        mutation: gql(createStoryMember),
        variables: { input },
        refetchQueries: [
          {
            query: gql(getStory),
            variables: { id: storyId },
          },
        ],
        awaitRefetchQueries: true,
      });

      return {
        success: true,
        membership: result.data.createStoryMember,
      };
    } catch (error) {
      console.error('Error joining story:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
      };
    }
  }

  // Leave a story
  static async leaveStory(storyId) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      // Find the user's membership record
      const storyResult = await this.getStoryById(storyId);
      if (!storyResult.success) {
        throw new Error('Story not found');
      }

      const story = storyResult.story;
      const membership = story.members?.items?.find(member => member.userId === userId);

      if (!membership) {
        return {
          success: false,
          error: 'You are not a member of this story',
        };
      }

      // Don't allow the owner to leave (owner is determined by Cognito)
      if (story.owner === userId) {
        return {
          success: false,
          error: 'Story owners cannot leave their own story',
        };
      }

      const result = await apolloClient.mutate({
        mutation: gql(deleteStoryMember),
        variables: { input: { id: membership.id } },
        refetchQueries: [
          {
            query: gql(getStory),
            variables: { id: storyId },
          },
        ],
        awaitRefetchQueries: true,
      });

      return {
        success: true,
        membership: result.data.deleteStoryMember,
      };
    } catch (error) {
      console.error('Error leaving story:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
      };
    }
  }

  // Update member role
  static async updateMemberRole(membershipId, newRole) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const input = {
        id: membershipId,
        role: newRole,
      };

      const result = await apolloClient.mutate({
        mutation: gql(updateStoryMember),
        variables: { input },
      });

      return {
        success: true,
        membership: result.data.updateStoryMember,
      };
    } catch (error) {
      console.error('Error updating member role:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
      };
    }
  }

  // Remove member from story
  static async removeMember(membershipId, storyId) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const result = await apolloClient.mutate({
        mutation: gql(deleteStoryMember),
        variables: { input: { id: membershipId } },
        refetchQueries: [
          {
            query: gql(getStory),
            variables: { id: storyId },
          },
        ],
        awaitRefetchQueries: true,
      });

      return {
        success: true,
        membership: result.data.deleteStoryMember,
      };
    } catch (error) {
      console.error('Error removing member:', error);
      return {
        success: false,
        error: formatGraphQLError(error),
      };
    }
  }

  // Get story member statistics
  static getStoryMemberStats(story) {
    const members = story.members?.items || [];
    const ownerId = story.owner; // Cognito owner ID

    const stats = {
      totalMembers: members.length,
      contributors: members.filter(member => member.role === 'contributor').length,
      editors: members.filter(member => member.role === 'editor').length,
      administrators: members.filter(member => member.role === 'admin').length,
      owners: members.filter(member => member.role === 'owner').length,
      ownerId: ownerId,
      recentJoins: members
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5),
    };

    return stats;
  }

  // Check if user can manage members (owner or admin)
  static async canManageMembers(storyId) {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        return false;
      }

      const storyResult = await this.getStoryById(storyId);
      if (!storyResult.success) {
        return false;
      }

      const story = storyResult.story;

      // Owner can always manage
      if (story.owner === userId) {
        return true;
      }

      // Check if user is an admin
      const membership = story.members?.items?.find(member => member.userId === userId);
      return membership?.role === 'admin';
    } catch (error) {
      console.error('Error checking member management permissions:', error);
      return false;
    }
  }
}

export default StoryService;