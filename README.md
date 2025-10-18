# A Moment With

A collaborative storytelling platform that allows users to capture, organize, and share their precious moments and life stories with friends and family.

## Overview

A Moment With is a full-stack web application built with React and AWS Amplify that enables users to create stories, organize them into chapters, and capture moments with photos and videos. The platform supports collaborative storytelling where multiple users can contribute to shared stories.

## Features

### Core Features
- **User Authentication** - Secure sign-up, sign-in, and password recovery with AWS Cognito
- **Story Management** - Create, edit, and delete stories with cover photos and descriptions
- **Chapter Organization** - Organize moments into chapters with templates
- **Moment Capture** - Upload and manage photos and videos for each moment
- **Collaborative Storytelling** - Invite friends and family to contribute to stories
- **Profile & Settings** - Manage user profiles and application settings

### Media Features
- **Multi-Media Upload** - Support for images and videos
- **Video Preview** - In-app video playback with HTML5 player
- **Image Optimization** - Smart image loading and caching
- **S3 Storage** - Secure cloud storage for all media files

### User Experience
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Modern UI** - Material-UI components with custom theme
- **Real-time Updates** - GraphQL subscriptions for live data
- **Secure Access** - Role-based permissions for stories and moments

## Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Material-UI (MUI)** - Component library
- **React Router** - Client-side routing
- **Apollo Client** - GraphQL client

### Backend (AWS Amplify)
- **AWS Cognito** - Authentication and user management
- **AWS AppSync** - GraphQL API
- **AWS Lambda** - Serverless functions
- **Amazon DynamoDB** - NoSQL database
- **Amazon S3** - Media storage
- **CloudFormation** - Infrastructure as code

### GraphQL API
- User management
- Story and chapter operations
- Moment CRUD operations
- Media management
- Notifications system

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- AWS Account
- Amplify CLI (`npm install -g @aws-amplify/cli`)

### Installation

1. Clone the repository:
```bash
git clone git@github.com:ElroyRebello/amwwebamplify.git
cd amwwebamplify
```

2. Install dependencies:
```bash
npm install
```

3. Configure Amplify:
```bash
amplify configure
amplify init
```

4. Pull the backend environment:
```bash
amplify pull
```

5. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

### AWS Amplify Hosting

1. Build the application:
```bash
npm run build
```

2. Deploy to Amplify:
```bash
amplify publish
```

### Manual Deployment

1. Build the application:
```bash
npm run build
```

2. The `dist` folder contains the production build ready for deployment to any static hosting service.

## Project Structure

```
amwwebamplify/
├── amplify/                    # AWS Amplify backend configuration
│   ├── backend/
│   │   ├── api/               # GraphQL API and schema
│   │   ├── auth/              # Cognito authentication
│   │   ├── function/          # Lambda functions
│   │   └── storage/           # S3 storage configuration
│   └── team-provider-info.json
├── public/                     # Static assets
├── src/
│   ├── components/            # React components
│   │   ├── auth/             # Authentication components
│   │   ├── chapters/         # Chapter management
│   │   ├── common/           # Shared components
│   │   ├── dialogs/          # Modal dialogs
│   │   ├── layout/           # Layout components
│   │   └── moments/          # Moment components
│   ├── contexts/             # React contexts
│   ├── graphql/              # GraphQL queries and mutations
│   ├── hooks/                # Custom React hooks
│   ├── pages/                # Page components
│   ├── services/             # Business logic and API services
│   ├── styles/               # Theme and global styles
│   └── utils/                # Utility functions
├── package.json
└── vite.config.js
```

## Environment Variables

The application uses AWS Amplify configuration which is auto-generated. Sensitive configuration is managed through AWS Amplify environment variables.

## Key Components

### Pages
- **Dashboard** - Overview of stories and quick actions
- **Stories** - List and manage all stories
- **StoryDetail** - View and manage individual story with chapters and moments
- **Profile** - User profile management
- **Settings** - Application settings

### Services
- **storyService** - Story CRUD operations
- **userService** - User management
- **imageService** - Image upload and management
- **imageUrlCache** - S3 signed URL caching
- **graphql** - Apollo Client configuration

## Lambda Functions

### AMWSignUpPostConfirmation
Triggered after user sign-up to create user profile in DynamoDB.

### DeleteUserData
Handles cleanup of user data when account is deleted.

### StorageStatistics
Calculates and tracks storage usage per user.

## GraphQL Schema

The application uses AWS AppSync with a comprehensive GraphQL schema including:
- User
- Story
- Chapter
- Moment
- Media
- Notification
- SharedUrl
- StorageStatistics

## Contributing

This is a private project. For contributions, please contact the repository owner.

## License

All rights reserved.

## Contact

For questions or support, please contact: elroyrebello2015@gmail.com

## Acknowledgments

Built with AWS Amplify, React, and Material-UI.
