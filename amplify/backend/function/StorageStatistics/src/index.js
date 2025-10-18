/* Amplify Params - DO NOT EDIT
	API_AMW_GRAPHQLAPIENDPOINTOUTPUT
	API_AMW_GRAPHQLAPIIDOUTPUT
	API_AMW_GRAPHQLAPIKEYOUTPUT
	API_AMW_STORAGESTATISTICSTABLE_ARN
	API_AMW_STORAGESTATISTICSTABLE_NAME
	ENV
	REGION
	STORAGE_AMWSTORAGE_BUCKETNAME
Amplify Params - DO NOT EDIT */

const { S3Client, GetObjectCommand } = require('@aws-sdk/client-s3');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand, QueryCommand, DeleteCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

// Initialize AWS SDK clients
const s3Client = new S3Client({ region: process.env.REGION });
const dynamoClient = new DynamoDBClient({ region: process.env.REGION });
const docClient = DynamoDBDocumentClient.from(dynamoClient);

const BUCKET_NAME = process.env.STORAGE_AMWSTORAGE_BUCKETNAME;
const TABLE_NAME = process.env.API_AMW_STORAGESTATISTICSTABLE_NAME;

/**
 * StorageStatistics Lambda Function
 * Tracks file uploads and deletions for storage usage monitoring
 *
 * @param {Object} event - Lambda event containing payload with userId, s3Key, and actionType
 * @returns {Boolean} - Success status
 */
exports.handler = async (event) => {
  console.log('StorageStatistics triggered:', JSON.stringify(event, null, 2));

  try {
    // Extract payload from GraphQL mutation arguments
    const { userId, actionType, s3Key } = event.arguments.payload;

    // Validate required parameters
    if (!userId || !actionType || !s3Key) {
      console.error('Missing required parameters:', { userId, actionType, s3Key });
      return false;
    }

    if (actionType === 'ADD') {
      return await handleFileUpload(userId, s3Key);
    } else if (actionType === 'DELETE') {
      return await handleFileDeletion(userId, s3Key);
    } else {
      console.error('Invalid actionType:', actionType);
      return false;
    }
  } catch (error) {
    console.error('StorageStatistics error:', error);
    return false;
  }
};

/**
 * Handle file upload - get file size from S3 and create StorageStatistics record
 */
async function handleFileUpload(userId, s3Key) {
  try {
    // Get file metadata from S3
    const getObjectCommand = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: s3Key
    });

    const s3Object = await s3Client.send(getObjectCommand);

    // Calculate file size in MB
    const fileSizeMB = parseFloat((s3Object.ContentLength / (1024 * 1024)).toFixed(3));

    // Create StorageStatistics record
    const recordId = uuidv4();
    const timestamp = new Date().toISOString();

    const putCommand = new PutCommand({
      TableName: TABLE_NAME,
      Item: {
        id: recordId,
        userId: userId,
        s3Key: s3Key,
        fileSize: `${fileSizeMB}-MB`,
        timestamp: Math.floor(Date.now() / 1000), // Unix timestamp
        createdAt: timestamp,
        updatedAt: timestamp,
        _version: 1,
        _lastChangedAt: Math.floor(Date.now() / 1000),
        __typename: 'StorageStatistics'
      }
    });

    await docClient.send(putCommand);

    console.log('StorageStatistics record created:', {
      id: recordId,
      userId,
      s3Key,
      fileSize: `${fileSizeMB}-MB`
    });

    return true;
  } catch (error) {
    console.error('Error handling file upload:', error);
    throw error;
  }
}

/**
 * Handle file deletion - find and delete StorageStatistics record by s3Key
 */
async function handleFileDeletion(userId, s3Key) {
  try {
    // Query for the StorageStatistics record by userId and s3Key
    const queryCommand = new QueryCommand({
      TableName: TABLE_NAME,
      IndexName: 'byUserId',
      KeyConditionExpression: 'userId = :userId',
      FilterExpression: 's3Key = :s3Key',
      ExpressionAttributeValues: {
        ':userId': userId,
        ':s3Key': s3Key
      }
    });

    const queryResult = await docClient.send(queryCommand);

    if (!queryResult.Items || queryResult.Items.length === 0) {
      console.warn('No StorageStatistics record found for s3Key:', s3Key);
      return false;
    }

    // Delete the record
    const record = queryResult.Items[0];
    const deleteCommand = new DeleteCommand({
      TableName: TABLE_NAME,
      Key: {
        id: record.id
      }
    });

    await docClient.send(deleteCommand);

    console.log('StorageStatistics record deleted:', {
      id: record.id,
      userId,
      s3Key
    });

    return true;
  } catch (error) {
    console.error('Error handling file deletion:', error);
    throw error;
  }
}
