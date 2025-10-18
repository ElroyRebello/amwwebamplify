/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const storageStatistics = /* GraphQL */ `
  mutation StorageStatistics($payload: StorageStatisticsPayload!) {
    storageStatistics(payload: $payload)
  }
`;
export const deleteUserData = /* GraphQL */ `
  mutation DeleteUserData($payload: DeleteUserDataPayload!) {
    deleteUserData(payload: $payload)
  }
`;
export const sendEmail = /* GraphQL */ `
  mutation SendEmail($payload: SendEmailPayload!) {
    sendEmail(payload: $payload)
  }
`;
export const sendNotification = /* GraphQL */ `
  mutation SendNotification($payload: PushNotificationPayload!) {
    sendNotification(payload: $payload)
  }
`;
export const createUser = /* GraphQL */ `
  mutation CreateUser(
    $input: CreateUserInput!
    $condition: ModelUserConditionInput
  ) {
    createUser(input: $input, condition: $condition) {
      id
      name
      lastName
      email
      imageUrl
      bio
      funFacts
      sharingMoments
      isAccountProtected
      dateOfBirth
      gender
      userDevices {
        channelType
        deviceToken
        __typename
      }
      stories {
        nextToken
        __typename
      }
      taggedMoments {
        nextToken
        __typename
      }
      emergency {
        id
        userId
        firstName
        lastName
        contact
        email
        createdAt
        updatedAt
        __typename
      }
      storageStats {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      userEmergencyId
      __typename
    }
  }
`;
export const updateUser = /* GraphQL */ `
  mutation UpdateUser(
    $input: UpdateUserInput!
    $condition: ModelUserConditionInput
  ) {
    updateUser(input: $input, condition: $condition) {
      id
      name
      lastName
      email
      imageUrl
      bio
      funFacts
      sharingMoments
      isAccountProtected
      dateOfBirth
      gender
      userDevices {
        channelType
        deviceToken
        __typename
      }
      stories {
        nextToken
        __typename
      }
      taggedMoments {
        nextToken
        __typename
      }
      emergency {
        id
        userId
        firstName
        lastName
        contact
        email
        createdAt
        updatedAt
        __typename
      }
      storageStats {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      userEmergencyId
      __typename
    }
  }
`;
export const deleteUser = /* GraphQL */ `
  mutation DeleteUser(
    $input: DeleteUserInput!
    $condition: ModelUserConditionInput
  ) {
    deleteUser(input: $input, condition: $condition) {
      id
      name
      lastName
      email
      imageUrl
      bio
      funFacts
      sharingMoments
      isAccountProtected
      dateOfBirth
      gender
      userDevices {
        channelType
        deviceToken
        __typename
      }
      stories {
        nextToken
        __typename
      }
      taggedMoments {
        nextToken
        __typename
      }
      emergency {
        id
        userId
        firstName
        lastName
        contact
        email
        createdAt
        updatedAt
        __typename
      }
      storageStats {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      userEmergencyId
      __typename
    }
  }
`;
export const createStory = /* GraphQL */ `
  mutation CreateStory(
    $input: CreateStoryInput!
    $condition: ModelStoryConditionInput
  ) {
    createStory(input: $input, condition: $condition) {
      id
      title
      imageUrl
      inviteCode
      inviteCodeForOwner
      locked
      members {
        nextToken
        __typename
      }
      chapters {
        nextToken
        __typename
      }
      sharedUrls {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const updateStory = /* GraphQL */ `
  mutation UpdateStory(
    $input: UpdateStoryInput!
    $condition: ModelStoryConditionInput
  ) {
    updateStory(input: $input, condition: $condition) {
      id
      title
      imageUrl
      inviteCode
      inviteCodeForOwner
      locked
      members {
        nextToken
        __typename
      }
      chapters {
        nextToken
        __typename
      }
      sharedUrls {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const deleteStory = /* GraphQL */ `
  mutation DeleteStory(
    $input: DeleteStoryInput!
    $condition: ModelStoryConditionInput
  ) {
    deleteStory(input: $input, condition: $condition) {
      id
      title
      imageUrl
      inviteCode
      inviteCodeForOwner
      locked
      members {
        nextToken
        __typename
      }
      chapters {
        nextToken
        __typename
      }
      sharedUrls {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const createStoryMember = /* GraphQL */ `
  mutation CreateStoryMember(
    $input: CreateStoryMemberInput!
    $condition: ModelStoryMemberConditionInput
  ) {
    createStoryMember(input: $input, condition: $condition) {
      id
      userId
      storyId
      role
      user {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      story {
        id
        title
        imageUrl
        inviteCode
        inviteCodeForOwner
        locked
        createdAt
        updatedAt
        owner
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const updateStoryMember = /* GraphQL */ `
  mutation UpdateStoryMember(
    $input: UpdateStoryMemberInput!
    $condition: ModelStoryMemberConditionInput
  ) {
    updateStoryMember(input: $input, condition: $condition) {
      id
      userId
      storyId
      role
      user {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      story {
        id
        title
        imageUrl
        inviteCode
        inviteCodeForOwner
        locked
        createdAt
        updatedAt
        owner
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const deleteStoryMember = /* GraphQL */ `
  mutation DeleteStoryMember(
    $input: DeleteStoryMemberInput!
    $condition: ModelStoryMemberConditionInput
  ) {
    deleteStoryMember(input: $input, condition: $condition) {
      id
      userId
      storyId
      role
      user {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      story {
        id
        title
        imageUrl
        inviteCode
        inviteCodeForOwner
        locked
        createdAt
        updatedAt
        owner
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const createChapter = /* GraphQL */ `
  mutation CreateChapter(
    $input: CreateChapterInput!
    $condition: ModelChapterConditionInput
  ) {
    createChapter(input: $input, condition: $condition) {
      id
      title
      imageUrl
      order
      isDefault
      storyId
      story {
        id
        title
        imageUrl
        inviteCode
        inviteCodeForOwner
        locked
        createdAt
        updatedAt
        owner
        __typename
      }
      moments {
        nextToken
        __typename
      }
      questions {
        nextToken
        __typename
      }
      sharedUrls {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const updateChapter = /* GraphQL */ `
  mutation UpdateChapter(
    $input: UpdateChapterInput!
    $condition: ModelChapterConditionInput
  ) {
    updateChapter(input: $input, condition: $condition) {
      id
      title
      imageUrl
      order
      isDefault
      storyId
      story {
        id
        title
        imageUrl
        inviteCode
        inviteCodeForOwner
        locked
        createdAt
        updatedAt
        owner
        __typename
      }
      moments {
        nextToken
        __typename
      }
      questions {
        nextToken
        __typename
      }
      sharedUrls {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const deleteChapter = /* GraphQL */ `
  mutation DeleteChapter(
    $input: DeleteChapterInput!
    $condition: ModelChapterConditionInput
  ) {
    deleteChapter(input: $input, condition: $condition) {
      id
      title
      imageUrl
      order
      isDefault
      storyId
      story {
        id
        title
        imageUrl
        inviteCode
        inviteCodeForOwner
        locked
        createdAt
        updatedAt
        owner
        __typename
      }
      moments {
        nextToken
        __typename
      }
      questions {
        nextToken
        __typename
      }
      sharedUrls {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const createMoment = /* GraphQL */ `
  mutation CreateMoment(
    $input: CreateMomentInput!
    $condition: ModelMomentConditionInput
  ) {
    createMoment(input: $input, condition: $condition) {
      id
      title
      description
      imageUrl
      mediaId
      order
      timestamp
      taggedUserId
      userId
      chapterId
      storyId
      reportedCount
      chapter {
        id
        title
        imageUrl
        order
        isDefault
        storyId
        createdAt
        updatedAt
        owner
        __typename
      }
      taggedUser {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      media {
        id
        parentId
        imageUrl
        videoUrl
        mediaSizeMegaBytes
        isVideo
        timestamp
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      momentMediaId
      __typename
    }
  }
`;
export const updateMoment = /* GraphQL */ `
  mutation UpdateMoment(
    $input: UpdateMomentInput!
    $condition: ModelMomentConditionInput
  ) {
    updateMoment(input: $input, condition: $condition) {
      id
      title
      description
      imageUrl
      mediaId
      order
      timestamp
      taggedUserId
      userId
      chapterId
      storyId
      reportedCount
      chapter {
        id
        title
        imageUrl
        order
        isDefault
        storyId
        createdAt
        updatedAt
        owner
        __typename
      }
      taggedUser {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      media {
        id
        parentId
        imageUrl
        videoUrl
        mediaSizeMegaBytes
        isVideo
        timestamp
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      momentMediaId
      __typename
    }
  }
`;
export const deleteMoment = /* GraphQL */ `
  mutation DeleteMoment(
    $input: DeleteMomentInput!
    $condition: ModelMomentConditionInput
  ) {
    deleteMoment(input: $input, condition: $condition) {
      id
      title
      description
      imageUrl
      mediaId
      order
      timestamp
      taggedUserId
      userId
      chapterId
      storyId
      reportedCount
      chapter {
        id
        title
        imageUrl
        order
        isDefault
        storyId
        createdAt
        updatedAt
        owner
        __typename
      }
      taggedUser {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      media {
        id
        parentId
        imageUrl
        videoUrl
        mediaSizeMegaBytes
        isVideo
        timestamp
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      momentMediaId
      __typename
    }
  }
`;
export const createMedia = /* GraphQL */ `
  mutation CreateMedia(
    $input: CreateMediaInput!
    $condition: ModelMediaConditionInput
  ) {
    createMedia(input: $input, condition: $condition) {
      id
      parentId
      imageUrl
      videoUrl
      mediaSizeMegaBytes
      isVideo
      timestamp
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const updateMedia = /* GraphQL */ `
  mutation UpdateMedia(
    $input: UpdateMediaInput!
    $condition: ModelMediaConditionInput
  ) {
    updateMedia(input: $input, condition: $condition) {
      id
      parentId
      imageUrl
      videoUrl
      mediaSizeMegaBytes
      isVideo
      timestamp
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const deleteMedia = /* GraphQL */ `
  mutation DeleteMedia(
    $input: DeleteMediaInput!
    $condition: ModelMediaConditionInput
  ) {
    deleteMedia(input: $input, condition: $condition) {
      id
      parentId
      imageUrl
      videoUrl
      mediaSizeMegaBytes
      isVideo
      timestamp
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const createQuestion = /* GraphQL */ `
  mutation CreateQuestion(
    $input: CreateQuestionInput!
    $condition: ModelQuestionConditionInput
  ) {
    createQuestion(input: $input, condition: $condition) {
      id
      title
      userId
      toUserId
      timestamp
      chapterId
      answerId
      chapter {
        id
        title
        imageUrl
        order
        isDefault
        storyId
        createdAt
        updatedAt
        owner
        __typename
      }
      answer {
        id
        text
        userId
        questionId
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      questionAnswerId
      __typename
    }
  }
`;
export const updateQuestion = /* GraphQL */ `
  mutation UpdateQuestion(
    $input: UpdateQuestionInput!
    $condition: ModelQuestionConditionInput
  ) {
    updateQuestion(input: $input, condition: $condition) {
      id
      title
      userId
      toUserId
      timestamp
      chapterId
      answerId
      chapter {
        id
        title
        imageUrl
        order
        isDefault
        storyId
        createdAt
        updatedAt
        owner
        __typename
      }
      answer {
        id
        text
        userId
        questionId
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      questionAnswerId
      __typename
    }
  }
`;
export const deleteQuestion = /* GraphQL */ `
  mutation DeleteQuestion(
    $input: DeleteQuestionInput!
    $condition: ModelQuestionConditionInput
  ) {
    deleteQuestion(input: $input, condition: $condition) {
      id
      title
      userId
      toUserId
      timestamp
      chapterId
      answerId
      chapter {
        id
        title
        imageUrl
        order
        isDefault
        storyId
        createdAt
        updatedAt
        owner
        __typename
      }
      answer {
        id
        text
        userId
        questionId
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      questionAnswerId
      __typename
    }
  }
`;
export const createAnswer = /* GraphQL */ `
  mutation CreateAnswer(
    $input: CreateAnswerInput!
    $condition: ModelAnswerConditionInput
  ) {
    createAnswer(input: $input, condition: $condition) {
      id
      text
      userId
      questionId
      attachments {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const updateAnswer = /* GraphQL */ `
  mutation UpdateAnswer(
    $input: UpdateAnswerInput!
    $condition: ModelAnswerConditionInput
  ) {
    updateAnswer(input: $input, condition: $condition) {
      id
      text
      userId
      questionId
      attachments {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const deleteAnswer = /* GraphQL */ `
  mutation DeleteAnswer(
    $input: DeleteAnswerInput!
    $condition: ModelAnswerConditionInput
  ) {
    deleteAnswer(input: $input, condition: $condition) {
      id
      text
      userId
      questionId
      attachments {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const createAttachment = /* GraphQL */ `
  mutation CreateAttachment(
    $input: CreateAttachmentInput!
    $condition: ModelAttachmentConditionInput
  ) {
    createAttachment(input: $input, condition: $condition) {
      id
      parentId
      userId
      elementId
      type
      timestamp
      answerId
      answer {
        id
        text
        userId
        questionId
        createdAt
        updatedAt
        __typename
      }
      media {
        id
        parentId
        imageUrl
        videoUrl
        mediaSizeMegaBytes
        isVideo
        timestamp
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      attachmentMediaId
      __typename
    }
  }
`;
export const updateAttachment = /* GraphQL */ `
  mutation UpdateAttachment(
    $input: UpdateAttachmentInput!
    $condition: ModelAttachmentConditionInput
  ) {
    updateAttachment(input: $input, condition: $condition) {
      id
      parentId
      userId
      elementId
      type
      timestamp
      answerId
      answer {
        id
        text
        userId
        questionId
        createdAt
        updatedAt
        __typename
      }
      media {
        id
        parentId
        imageUrl
        videoUrl
        mediaSizeMegaBytes
        isVideo
        timestamp
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      attachmentMediaId
      __typename
    }
  }
`;
export const deleteAttachment = /* GraphQL */ `
  mutation DeleteAttachment(
    $input: DeleteAttachmentInput!
    $condition: ModelAttachmentConditionInput
  ) {
    deleteAttachment(input: $input, condition: $condition) {
      id
      parentId
      userId
      elementId
      type
      timestamp
      answerId
      answer {
        id
        text
        userId
        questionId
        createdAt
        updatedAt
        __typename
      }
      media {
        id
        parentId
        imageUrl
        videoUrl
        mediaSizeMegaBytes
        isVideo
        timestamp
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      attachmentMediaId
      __typename
    }
  }
`;
export const createSharedUrl = /* GraphQL */ `
  mutation CreateSharedUrl(
    $input: CreateSharedUrlInput!
    $condition: ModelSharedUrlConditionInput
  ) {
    createSharedUrl(input: $input, condition: $condition) {
      id
      url
      isReady
      timestamp
      userId
      chapterId
      storyId
      chapter {
        id
        title
        imageUrl
        order
        isDefault
        storyId
        createdAt
        updatedAt
        owner
        __typename
      }
      story {
        id
        title
        imageUrl
        inviteCode
        inviteCodeForOwner
        locked
        createdAt
        updatedAt
        owner
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const updateSharedUrl = /* GraphQL */ `
  mutation UpdateSharedUrl(
    $input: UpdateSharedUrlInput!
    $condition: ModelSharedUrlConditionInput
  ) {
    updateSharedUrl(input: $input, condition: $condition) {
      id
      url
      isReady
      timestamp
      userId
      chapterId
      storyId
      chapter {
        id
        title
        imageUrl
        order
        isDefault
        storyId
        createdAt
        updatedAt
        owner
        __typename
      }
      story {
        id
        title
        imageUrl
        inviteCode
        inviteCodeForOwner
        locked
        createdAt
        updatedAt
        owner
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const deleteSharedUrl = /* GraphQL */ `
  mutation DeleteSharedUrl(
    $input: DeleteSharedUrlInput!
    $condition: ModelSharedUrlConditionInput
  ) {
    deleteSharedUrl(input: $input, condition: $condition) {
      id
      url
      isReady
      timestamp
      userId
      chapterId
      storyId
      chapter {
        id
        title
        imageUrl
        order
        isDefault
        storyId
        createdAt
        updatedAt
        owner
        __typename
      }
      story {
        id
        title
        imageUrl
        inviteCode
        inviteCodeForOwner
        locked
        createdAt
        updatedAt
        owner
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const createEmergency = /* GraphQL */ `
  mutation CreateEmergency(
    $input: CreateEmergencyInput!
    $condition: ModelEmergencyConditionInput
  ) {
    createEmergency(input: $input, condition: $condition) {
      id
      userId
      firstName
      lastName
      contact
      email
      user {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const updateEmergency = /* GraphQL */ `
  mutation UpdateEmergency(
    $input: UpdateEmergencyInput!
    $condition: ModelEmergencyConditionInput
  ) {
    updateEmergency(input: $input, condition: $condition) {
      id
      userId
      firstName
      lastName
      contact
      email
      user {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const deleteEmergency = /* GraphQL */ `
  mutation DeleteEmergency(
    $input: DeleteEmergencyInput!
    $condition: ModelEmergencyConditionInput
  ) {
    deleteEmergency(input: $input, condition: $condition) {
      id
      userId
      firstName
      lastName
      contact
      email
      user {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const createStorageStatistics = /* GraphQL */ `
  mutation CreateStorageStatistics(
    $input: CreateStorageStatisticsInput!
    $condition: ModelStorageStatisticsConditionInput
  ) {
    createStorageStatistics(input: $input, condition: $condition) {
      id
      fileSize
      s3Key
      timestamp
      userId
      user {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const updateStorageStatistics = /* GraphQL */ `
  mutation UpdateStorageStatistics(
    $input: UpdateStorageStatisticsInput!
    $condition: ModelStorageStatisticsConditionInput
  ) {
    updateStorageStatistics(input: $input, condition: $condition) {
      id
      fileSize
      s3Key
      timestamp
      userId
      user {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const deleteStorageStatistics = /* GraphQL */ `
  mutation DeleteStorageStatistics(
    $input: DeleteStorageStatisticsInput!
    $condition: ModelStorageStatisticsConditionInput
  ) {
    deleteStorageStatistics(input: $input, condition: $condition) {
      id
      fileSize
      s3Key
      timestamp
      userId
      user {
        id
        name
        lastName
        email
        imageUrl
        bio
        funFacts
        sharingMoments
        isAccountProtected
        dateOfBirth
        gender
        createdAt
        updatedAt
        userEmergencyId
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const createNotification = /* GraphQL */ `
  mutation CreateNotification(
    $input: CreateNotificationInput!
    $condition: ModelNotificationConditionInput
  ) {
    createNotification(input: $input, condition: $condition) {
      id
      title
      message
      timestamp
      isRead
      toUserId
      fromUserId
      storyId
      momentId
      storyName
      storyImageUrl
      inviteCode
      isStoryJoined
      redirectUrl
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const updateNotification = /* GraphQL */ `
  mutation UpdateNotification(
    $input: UpdateNotificationInput!
    $condition: ModelNotificationConditionInput
  ) {
    updateNotification(input: $input, condition: $condition) {
      id
      title
      message
      timestamp
      isRead
      toUserId
      fromUserId
      storyId
      momentId
      storyName
      storyImageUrl
      inviteCode
      isStoryJoined
      redirectUrl
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const deleteNotification = /* GraphQL */ `
  mutation DeleteNotification(
    $input: DeleteNotificationInput!
    $condition: ModelNotificationConditionInput
  ) {
    deleteNotification(input: $input, condition: $condition) {
      id
      title
      message
      timestamp
      isRead
      toUserId
      fromUserId
      storyId
      momentId
      storyName
      storyImageUrl
      inviteCode
      isStoryJoined
      redirectUrl
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const createReport = /* GraphQL */ `
  mutation CreateReport(
    $input: CreateReportInput!
    $condition: ModelReportConditionInput
  ) {
    createReport(input: $input, condition: $condition) {
      id
      name
      userID
      email
      reason
      reportedContent
      timestamp
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const updateReport = /* GraphQL */ `
  mutation UpdateReport(
    $input: UpdateReportInput!
    $condition: ModelReportConditionInput
  ) {
    updateReport(input: $input, condition: $condition) {
      id
      name
      userID
      email
      reason
      reportedContent
      timestamp
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const deleteReport = /* GraphQL */ `
  mutation DeleteReport(
    $input: DeleteReportInput!
    $condition: ModelReportConditionInput
  ) {
    deleteReport(input: $input, condition: $condition) {
      id
      name
      userID
      email
      reason
      reportedContent
      timestamp
      createdAt
      updatedAt
      __typename
    }
  }
`;
