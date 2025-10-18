/* Amplify Params - DO NOT EDIT
	API_AMW_GRAPHQLAPIENDPOINTOUTPUT
	API_AMW_GRAPHQLAPIIDOUTPUT
	API_AMW_GRAPHQLAPIKEYOUTPUT
	ENV
	REGION
Amplify Params - DO NOT EDIT */

const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

// Initialize DynamoDB client
const dynamoClient = new DynamoDBClient({ region: process.env.REGION });
const docClient = DynamoDBDocumentClient.from(dynamoClient);

/**
 * AMWSignUpPostConfirmation Lambda Function
 * Cognito Post-Confirmation Trigger
 * Automatically creates a User record in DynamoDB after successful signup
 *
 * @param {Object} event - Cognito Post Confirmation trigger event
 * @returns {Object} - The event object (required by Cognito)
 */
exports.handler = async (event) => {
  console.log('AMWSignUpPostConfirmation triggered:', JSON.stringify(event, null, 2));

  try {
    const { userAttributes } = event.request;

    // Extract user information from Cognito attributes
    const userId = userAttributes.sub;
    const email = userAttributes.email;

    // Use Cognito standard attributes for first and last name
    const firstName = userAttributes.given_name || userAttributes.name || '';
    const lastName = userAttributes.family_name || '';

    const timestamp = new Date().toISOString();

    // Construct User table name (format: User-{apiId}-{env})
    const TABLE_NAME = `User-${process.env.API_AMW_GRAPHQLAPIIDOUTPUT}-${process.env.ENV}`;

    // Create User record
    const putCommand = new PutCommand({
      TableName: TABLE_NAME,
      Item: {
        id: userId,
        name: firstName,
        lastName: lastName,
        email: email,
        isAccountProtected: true,
        createdAt: timestamp,
        updatedAt: timestamp,
        _version: 1,
        _lastChangedAt: Math.floor(Date.now() / 1000),
        __typename: 'User'
      }
    });

    await docClient.send(putCommand);

    console.log('User profile created successfully:', {
      id: userId,
      name: firstName,
      lastName: lastName,
      email: email
    });

  } catch (error) {
    console.error('Error creating user profile:', error);
    // Don't throw error - allow signup to complete even if User record creation fails
    // The user can update their profile later
  }

  // IMPORTANT: Return the event object for Cognito to continue the authentication flow
  return event;
};
