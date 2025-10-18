/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const onCreateUser = /* GraphQL */ `
  subscription OnCreateUser(
    $filter: ModelSubscriptionUserFilterInput
    $id: String
  ) {
    onCreateUser(filter: $filter, id: $id) {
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
export const onUpdateUser = /* GraphQL */ `
  subscription OnUpdateUser(
    $filter: ModelSubscriptionUserFilterInput
    $id: String
  ) {
    onUpdateUser(filter: $filter, id: $id) {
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
export const onDeleteUser = /* GraphQL */ `
  subscription OnDeleteUser(
    $filter: ModelSubscriptionUserFilterInput
    $id: String
  ) {
    onDeleteUser(filter: $filter, id: $id) {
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
export const onCreateStory = /* GraphQL */ `
  subscription OnCreateStory(
    $filter: ModelSubscriptionStoryFilterInput
    $owner: String
  ) {
    onCreateStory(filter: $filter, owner: $owner) {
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
export const onUpdateStory = /* GraphQL */ `
  subscription OnUpdateStory(
    $filter: ModelSubscriptionStoryFilterInput
    $owner: String
  ) {
    onUpdateStory(filter: $filter, owner: $owner) {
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
export const onDeleteStory = /* GraphQL */ `
  subscription OnDeleteStory(
    $filter: ModelSubscriptionStoryFilterInput
    $owner: String
  ) {
    onDeleteStory(filter: $filter, owner: $owner) {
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
export const onCreateStoryMember = /* GraphQL */ `
  subscription OnCreateStoryMember(
    $filter: ModelSubscriptionStoryMemberFilterInput
  ) {
    onCreateStoryMember(filter: $filter) {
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
export const onUpdateStoryMember = /* GraphQL */ `
  subscription OnUpdateStoryMember(
    $filter: ModelSubscriptionStoryMemberFilterInput
  ) {
    onUpdateStoryMember(filter: $filter) {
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
export const onDeleteStoryMember = /* GraphQL */ `
  subscription OnDeleteStoryMember(
    $filter: ModelSubscriptionStoryMemberFilterInput
  ) {
    onDeleteStoryMember(filter: $filter) {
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
export const onCreateChapter = /* GraphQL */ `
  subscription OnCreateChapter(
    $filter: ModelSubscriptionChapterFilterInput
    $owner: String
  ) {
    onCreateChapter(filter: $filter, owner: $owner) {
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
export const onUpdateChapter = /* GraphQL */ `
  subscription OnUpdateChapter(
    $filter: ModelSubscriptionChapterFilterInput
    $owner: String
  ) {
    onUpdateChapter(filter: $filter, owner: $owner) {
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
export const onDeleteChapter = /* GraphQL */ `
  subscription OnDeleteChapter(
    $filter: ModelSubscriptionChapterFilterInput
    $owner: String
  ) {
    onDeleteChapter(filter: $filter, owner: $owner) {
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
export const onCreateMoment = /* GraphQL */ `
  subscription OnCreateMoment(
    $filter: ModelSubscriptionMomentFilterInput
    $userId: String
  ) {
    onCreateMoment(filter: $filter, userId: $userId) {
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
export const onUpdateMoment = /* GraphQL */ `
  subscription OnUpdateMoment(
    $filter: ModelSubscriptionMomentFilterInput
    $userId: String
  ) {
    onUpdateMoment(filter: $filter, userId: $userId) {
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
export const onDeleteMoment = /* GraphQL */ `
  subscription OnDeleteMoment(
    $filter: ModelSubscriptionMomentFilterInput
    $userId: String
  ) {
    onDeleteMoment(filter: $filter, userId: $userId) {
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
export const onCreateMedia = /* GraphQL */ `
  subscription OnCreateMedia($filter: ModelSubscriptionMediaFilterInput) {
    onCreateMedia(filter: $filter) {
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
export const onUpdateMedia = /* GraphQL */ `
  subscription OnUpdateMedia($filter: ModelSubscriptionMediaFilterInput) {
    onUpdateMedia(filter: $filter) {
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
export const onDeleteMedia = /* GraphQL */ `
  subscription OnDeleteMedia($filter: ModelSubscriptionMediaFilterInput) {
    onDeleteMedia(filter: $filter) {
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
export const onCreateQuestion = /* GraphQL */ `
  subscription OnCreateQuestion($filter: ModelSubscriptionQuestionFilterInput) {
    onCreateQuestion(filter: $filter) {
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
export const onUpdateQuestion = /* GraphQL */ `
  subscription OnUpdateQuestion($filter: ModelSubscriptionQuestionFilterInput) {
    onUpdateQuestion(filter: $filter) {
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
export const onDeleteQuestion = /* GraphQL */ `
  subscription OnDeleteQuestion($filter: ModelSubscriptionQuestionFilterInput) {
    onDeleteQuestion(filter: $filter) {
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
export const onCreateAnswer = /* GraphQL */ `
  subscription OnCreateAnswer($filter: ModelSubscriptionAnswerFilterInput) {
    onCreateAnswer(filter: $filter) {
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
export const onUpdateAnswer = /* GraphQL */ `
  subscription OnUpdateAnswer($filter: ModelSubscriptionAnswerFilterInput) {
    onUpdateAnswer(filter: $filter) {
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
export const onDeleteAnswer = /* GraphQL */ `
  subscription OnDeleteAnswer($filter: ModelSubscriptionAnswerFilterInput) {
    onDeleteAnswer(filter: $filter) {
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
export const onCreateAttachment = /* GraphQL */ `
  subscription OnCreateAttachment(
    $filter: ModelSubscriptionAttachmentFilterInput
  ) {
    onCreateAttachment(filter: $filter) {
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
export const onUpdateAttachment = /* GraphQL */ `
  subscription OnUpdateAttachment(
    $filter: ModelSubscriptionAttachmentFilterInput
  ) {
    onUpdateAttachment(filter: $filter) {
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
export const onDeleteAttachment = /* GraphQL */ `
  subscription OnDeleteAttachment(
    $filter: ModelSubscriptionAttachmentFilterInput
  ) {
    onDeleteAttachment(filter: $filter) {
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
export const onCreateSharedUrl = /* GraphQL */ `
  subscription OnCreateSharedUrl(
    $filter: ModelSubscriptionSharedUrlFilterInput
  ) {
    onCreateSharedUrl(filter: $filter) {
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
export const onUpdateSharedUrl = /* GraphQL */ `
  subscription OnUpdateSharedUrl(
    $filter: ModelSubscriptionSharedUrlFilterInput
  ) {
    onUpdateSharedUrl(filter: $filter) {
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
export const onDeleteSharedUrl = /* GraphQL */ `
  subscription OnDeleteSharedUrl(
    $filter: ModelSubscriptionSharedUrlFilterInput
  ) {
    onDeleteSharedUrl(filter: $filter) {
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
export const onCreateEmergency = /* GraphQL */ `
  subscription OnCreateEmergency(
    $filter: ModelSubscriptionEmergencyFilterInput
    $userId: String
  ) {
    onCreateEmergency(filter: $filter, userId: $userId) {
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
export const onUpdateEmergency = /* GraphQL */ `
  subscription OnUpdateEmergency(
    $filter: ModelSubscriptionEmergencyFilterInput
    $userId: String
  ) {
    onUpdateEmergency(filter: $filter, userId: $userId) {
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
export const onDeleteEmergency = /* GraphQL */ `
  subscription OnDeleteEmergency(
    $filter: ModelSubscriptionEmergencyFilterInput
    $userId: String
  ) {
    onDeleteEmergency(filter: $filter, userId: $userId) {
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
export const onCreateStorageStatistics = /* GraphQL */ `
  subscription OnCreateStorageStatistics(
    $filter: ModelSubscriptionStorageStatisticsFilterInput
  ) {
    onCreateStorageStatistics(filter: $filter) {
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
export const onUpdateStorageStatistics = /* GraphQL */ `
  subscription OnUpdateStorageStatistics(
    $filter: ModelSubscriptionStorageStatisticsFilterInput
  ) {
    onUpdateStorageStatistics(filter: $filter) {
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
export const onDeleteStorageStatistics = /* GraphQL */ `
  subscription OnDeleteStorageStatistics(
    $filter: ModelSubscriptionStorageStatisticsFilterInput
  ) {
    onDeleteStorageStatistics(filter: $filter) {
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
export const onCreateNotification = /* GraphQL */ `
  subscription OnCreateNotification(
    $filter: ModelSubscriptionNotificationFilterInput
    $toUserId: String
  ) {
    onCreateNotification(filter: $filter, toUserId: $toUserId) {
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
export const onUpdateNotification = /* GraphQL */ `
  subscription OnUpdateNotification(
    $filter: ModelSubscriptionNotificationFilterInput
    $toUserId: String
  ) {
    onUpdateNotification(filter: $filter, toUserId: $toUserId) {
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
export const onDeleteNotification = /* GraphQL */ `
  subscription OnDeleteNotification(
    $filter: ModelSubscriptionNotificationFilterInput
    $toUserId: String
  ) {
    onDeleteNotification(filter: $filter, toUserId: $toUserId) {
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
export const onCreateReport = /* GraphQL */ `
  subscription OnCreateReport($filter: ModelSubscriptionReportFilterInput) {
    onCreateReport(filter: $filter) {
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
export const onUpdateReport = /* GraphQL */ `
  subscription OnUpdateReport($filter: ModelSubscriptionReportFilterInput) {
    onUpdateReport(filter: $filter) {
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
export const onDeleteReport = /* GraphQL */ `
  subscription OnDeleteReport($filter: ModelSubscriptionReportFilterInput) {
    onDeleteReport(filter: $filter) {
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
