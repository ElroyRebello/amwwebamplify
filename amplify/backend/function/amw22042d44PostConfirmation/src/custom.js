const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

// Initialize DynamoDB client
const dynamoClient = new DynamoDBClient({ region: process.env.REGION });
const docClient = DynamoDBDocumentClient.from(dynamoClient);

/**
 * Post Confirmation Lambda Trigger
 * Automatically creates a User record in DynamoDB after successful signup
 *
 * @type {import('@types/aws-lambda').PostConfirmationTriggerHandler}
 */
exports.handler = async (event, context) => {
  console.log('Post Confirmation triggered:', JSON.stringify(event, null, 2));

  try {
    const { userAttributes } = event.request;

    // Extract user information from Cognito attributes
    const userId = userAttributes.sub;
    const email = userAttributes.email;
    const fullName = userAttributes.name || '';

    // Split name into first and last name
    const nameParts = fullName.trim().split(' ');
    const firstName = nameParts.slice(0, -1).join(' ') || nameParts[0] || '';
    const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';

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
