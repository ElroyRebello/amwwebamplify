/* Amplify Params - DO NOT EDIT
	API_AMW_GRAPHQLAPIENDPOINTOUTPUT
	API_AMW_GRAPHQLAPIIDOUTPUT
	API_AMW_GRAPHQLAPIKEYOUTPUT
	ENV
	REGION
Amplify Params - DO NOT EDIT */

const https = require('https');
const AWS = require('aws-sdk');
const urlParse = require('url').URL;

const GRAPHQL_ENDPOINT = process.env.API_AMW_GRAPHQLAPIENDPOINTOUTPUT;
const REGION = process.env.REGION;

/**
 * DeleteUserData Lambda Function
 * GDPR Compliance - Soft deletes all stories owned by a user
 *
 * @param {Object} event - Lambda event containing payload with userId
 * @returns {Boolean} - Success status
 */
exports.handler = async (event) => {
  console.log('DeleteUserData triggered:', JSON.stringify(event, null, 2));

  try {
    const { userId } = event.arguments.payload;

    if (!userId) {
      console.error('Missing required parameter: userId');
      return false;
    }

    // Query to find all StoryMember records for this user with role "owner"
    const listStoryMembersQuery = /* GraphQL */ `
      query ListStoryMembersByUser($userId: ID!) {
        listStoryMembers(filter: { userId: { eq: $userId }, role: { eq: "owner" } }) {
          items {
            id
            storyId
            story {
              id
              title
              _version
            }
          }
        }
      }
    `;

    const storyMembersResult = await executeGraphQL(listStoryMembersQuery, { userId });

    if (!storyMembersResult.data || !storyMembersResult.data.listStoryMembers) {
      console.log('No stories found for user:', userId);
      return true;
    }

    const storyMembers = storyMembersResult.data.listStoryMembers.items;
    console.log(`Found ${storyMembers.length} stories owned by user ${userId}`);

    // Soft-delete each story
    const deletePromises = storyMembers.map(async (member) => {
      const story = member.story;

      if (!story) {
        console.warn('Story not found for StoryMember:', member.id);
        return false;
      }

      const deleteStoryMutation = /* GraphQL */ `
        mutation DeleteStory($input: DeleteStoryInput!) {
          deleteStory(input: $input) {
            id
            _deleted
          }
        }
      `;

      const input = {
        id: story.id,
        _version: story._version
      };

      try {
        await executeGraphQL(deleteStoryMutation, { input });
        console.log('Soft-deleted story:', story.id, story.title);
        return true;
      } catch (error) {
        console.error('Error deleting story:', story.id, error);
        return false;
      }
    });

    await Promise.all(deletePromises);

    console.log(`Successfully processed deletion for user ${userId}`);
    return true;

  } catch (error) {
    console.error('DeleteUserData error:', error);
    return false;
  }
};

/**
 * Execute GraphQL query/mutation against AppSync
 */
async function executeGraphQL(query, variables) {
  const endpoint = new urlParse(GRAPHQL_ENDPOINT);

  const request = {
    hostname: endpoint.hostname,
    port: 443,
    path: endpoint.pathname,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const payload = {
    query: query,
    variables: variables
  };

  // Sign the request with IAM credentials
  const signer = new AWS.Signers.V4(request, 'appsync', true);
  signer.addAuthorization(AWS.config.credentials, new Date());

  return new Promise((resolve, reject) => {
    const req = https.request(request, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const response = JSON.parse(data);

          if (response.errors) {
            console.error('GraphQL errors:', JSON.stringify(response.errors, null, 2));
            reject(new Error('GraphQL request failed'));
          } else {
            resolve(response);
          }
        } catch (error) {
          console.error('Error parsing response:', error);
          reject(error);
        }
      });
    });

    req.on('error', (error) => {
      console.error('Request error:', error);
      reject(error);
    });

    req.write(JSON.stringify(payload));
    req.end();
  });
}
