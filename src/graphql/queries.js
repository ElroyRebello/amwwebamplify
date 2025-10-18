/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getUser = /* GraphQL */ `
  query GetUser($id: ID!) {
    getUser(id: $id) {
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
export const listUsers = /* GraphQL */ `
  query ListUsers(
    $filter: ModelUserFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listUsers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getStory = /* GraphQL */ `
  query GetStory($id: ID!) {
    getStory(id: $id) {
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
          storyId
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
          storyId
          moments {
            items {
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
              createdAt
              updatedAt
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
export const listStories = /* GraphQL */ `
  query ListStories(
    $filter: ModelStoryFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listStories(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const storyByInviteCode = /* GraphQL */ `
  query StoryByInviteCode(
    $inviteCode: String!
    $sortDirection: ModelSortDirection
    $filter: ModelStoryFilterInput
    $limit: Int
    $nextToken: String
  ) {
    storyByInviteCode(
      inviteCode: $inviteCode
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const storyByInviteCodeForOwner = /* GraphQL */ `
  query StoryByInviteCodeForOwner(
    $inviteCodeForOwner: String!
    $sortDirection: ModelSortDirection
    $filter: ModelStoryFilterInput
    $limit: Int
    $nextToken: String
  ) {
    storyByInviteCodeForOwner(
      inviteCodeForOwner: $inviteCodeForOwner
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getStoryMember = /* GraphQL */ `
  query GetStoryMember($id: ID!) {
    getStoryMember(id: $id) {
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
export const listStoryMembers = /* GraphQL */ `
  query ListStoryMembers(
    $filter: ModelStoryMemberFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listStoryMembers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        userId
        storyId
        role
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const storyMembersByUserIdAndStoryId = /* GraphQL */ `
  query StoryMembersByUserIdAndStoryId(
    $userId: ID!
    $storyId: ModelIDKeyConditionInput
    $sortDirection: ModelSortDirection
    $filter: ModelStoryMemberFilterInput
    $limit: Int
    $nextToken: String
  ) {
    storyMembersByUserIdAndStoryId(
      userId: $userId
      storyId: $storyId
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        userId
        storyId
        role
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const storyMembersByStoryIdAndUserId = /* GraphQL */ `
  query StoryMembersByStoryIdAndUserId(
    $storyId: ID!
    $userId: ModelIDKeyConditionInput
    $sortDirection: ModelSortDirection
    $filter: ModelStoryMemberFilterInput
    $limit: Int
    $nextToken: String
  ) {
    storyMembersByStoryIdAndUserId(
      storyId: $storyId
      userId: $userId
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        userId
        storyId
        role
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getChapter = /* GraphQL */ `
  query GetChapter($id: ID!) {
    getChapter(id: $id) {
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
export const listChapters = /* GraphQL */ `
  query ListChapters(
    $filter: ModelChapterFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listChapters(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const chapterByOrder = /* GraphQL */ `
  query ChapterByOrder(
    $order: Int!
    $sortDirection: ModelSortDirection
    $filter: ModelChapterFilterInput
    $limit: Int
    $nextToken: String
  ) {
    chapterByOrder(
      order: $order
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const chaptersByStoryId = /* GraphQL */ `
  query ChaptersByStoryId(
    $storyId: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelChapterFilterInput
    $limit: Int
    $nextToken: String
  ) {
    chaptersByStoryId(
      storyId: $storyId
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getMoment = /* GraphQL */ `
  query GetMoment($id: ID!) {
    getMoment(id: $id) {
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
export const listMoments = /* GraphQL */ `
  query ListMoments(
    $filter: ModelMomentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listMoments(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
        createdAt
        updatedAt
        momentMediaId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const momentByOrder = /* GraphQL */ `
  query MomentByOrder(
    $order: Int!
    $sortDirection: ModelSortDirection
    $filter: ModelMomentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    momentByOrder(
      order: $order
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
        createdAt
        updatedAt
        momentMediaId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const momentsByTaggedUserId = /* GraphQL */ `
  query MomentsByTaggedUserId(
    $taggedUserId: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelMomentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    momentsByTaggedUserId(
      taggedUserId: $taggedUserId
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
        createdAt
        updatedAt
        momentMediaId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const momentsByChapterId = /* GraphQL */ `
  query MomentsByChapterId(
    $chapterId: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelMomentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    momentsByChapterId(
      chapterId: $chapterId
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
        createdAt
        updatedAt
        momentMediaId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const momentsByStoryId = /* GraphQL */ `
  query MomentsByStoryId(
    $storyId: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelMomentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    momentsByStoryId(
      storyId: $storyId
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
        createdAt
        updatedAt
        momentMediaId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getMedia = /* GraphQL */ `
  query GetMedia($id: ID!) {
    getMedia(id: $id) {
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
export const listMedia = /* GraphQL */ `
  query ListMedia(
    $filter: ModelMediaFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listMedia(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getQuestion = /* GraphQL */ `
  query GetQuestion($id: ID!) {
    getQuestion(id: $id) {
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
export const listQuestions = /* GraphQL */ `
  query ListQuestions(
    $filter: ModelQuestionFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listQuestions(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        title
        userId
        toUserId
        timestamp
        chapterId
        answerId
        createdAt
        updatedAt
        questionAnswerId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const questionsByChapterId = /* GraphQL */ `
  query QuestionsByChapterId(
    $chapterId: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelQuestionFilterInput
    $limit: Int
    $nextToken: String
  ) {
    questionsByChapterId(
      chapterId: $chapterId
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        title
        userId
        toUserId
        timestamp
        chapterId
        answerId
        createdAt
        updatedAt
        questionAnswerId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getAnswer = /* GraphQL */ `
  query GetAnswer($id: ID!) {
    getAnswer(id: $id) {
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
export const listAnswers = /* GraphQL */ `
  query ListAnswers(
    $filter: ModelAnswerFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listAnswers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        text
        userId
        questionId
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getAttachment = /* GraphQL */ `
  query GetAttachment($id: ID!) {
    getAttachment(id: $id) {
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
export const listAttachments = /* GraphQL */ `
  query ListAttachments(
    $filter: ModelAttachmentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listAttachments(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        parentId
        userId
        elementId
        type
        timestamp
        answerId
        createdAt
        updatedAt
        attachmentMediaId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const attachmentsByAnswerId = /* GraphQL */ `
  query AttachmentsByAnswerId(
    $answerId: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelAttachmentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    attachmentsByAnswerId(
      answerId: $answerId
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        parentId
        userId
        elementId
        type
        timestamp
        answerId
        createdAt
        updatedAt
        attachmentMediaId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getSharedUrl = /* GraphQL */ `
  query GetSharedUrl($id: ID!) {
    getSharedUrl(id: $id) {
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
export const listSharedUrls = /* GraphQL */ `
  query ListSharedUrls(
    $filter: ModelSharedUrlFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listSharedUrls(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        url
        isReady
        timestamp
        userId
        chapterId
        storyId
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const sharedUrlsByChapterIdAndTimestamp = /* GraphQL */ `
  query SharedUrlsByChapterIdAndTimestamp(
    $chapterId: ID!
    $timestamp: ModelIntKeyConditionInput
    $sortDirection: ModelSortDirection
    $filter: ModelSharedUrlFilterInput
    $limit: Int
    $nextToken: String
  ) {
    sharedUrlsByChapterIdAndTimestamp(
      chapterId: $chapterId
      timestamp: $timestamp
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        url
        isReady
        timestamp
        userId
        chapterId
        storyId
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const sharedUrlsByStoryIdAndTimestamp = /* GraphQL */ `
  query SharedUrlsByStoryIdAndTimestamp(
    $storyId: ID!
    $timestamp: ModelIntKeyConditionInput
    $sortDirection: ModelSortDirection
    $filter: ModelSharedUrlFilterInput
    $limit: Int
    $nextToken: String
  ) {
    sharedUrlsByStoryIdAndTimestamp(
      storyId: $storyId
      timestamp: $timestamp
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        url
        isReady
        timestamp
        userId
        chapterId
        storyId
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getEmergency = /* GraphQL */ `
  query GetEmergency($id: ID!) {
    getEmergency(id: $id) {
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
export const listEmergencies = /* GraphQL */ `
  query ListEmergencies(
    $filter: ModelEmergencyFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listEmergencies(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getStorageStatistics = /* GraphQL */ `
  query GetStorageStatistics($id: ID!) {
    getStorageStatistics(id: $id) {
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
export const listStorageStatistics = /* GraphQL */ `
  query ListStorageStatistics(
    $filter: ModelStorageStatisticsFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listStorageStatistics(
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        fileSize
        s3Key
        timestamp
        userId
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const storageStatisticsByUserId = /* GraphQL */ `
  query StorageStatisticsByUserId(
    $userId: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelStorageStatisticsFilterInput
    $limit: Int
    $nextToken: String
  ) {
    storageStatisticsByUserId(
      userId: $userId
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        fileSize
        s3Key
        timestamp
        userId
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getNotification = /* GraphQL */ `
  query GetNotification($id: ID!) {
    getNotification(id: $id) {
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
export const listNotifications = /* GraphQL */ `
  query ListNotifications(
    $filter: ModelNotificationFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listNotifications(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getReport = /* GraphQL */ `
  query GetReport($id: ID!) {
    getReport(id: $id) {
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
export const listReports = /* GraphQL */ `
  query ListReports(
    $filter: ModelReportFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listReports(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
