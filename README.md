# ChitChat Frontend

ChitChat is a real-time messaging web application with private conversations, group chats, user search, notifications, profile views, and profile picture uploads.

- **Frontend:** this repository
- **Backend:** [shalini47ch/chit-chat](https://github.com/shalini47ch/chit-chat)

## Features

- User registration and login, including guest credentials
- JWT-based authenticated chat requests
- One-on-one messaging
- Real-time messages with Socket.IO
- Group chat creation
- Add and remove group members
- Rename group chats
- Search for users
- Unread message notifications
- View user profiles
- Cloudinary profile image uploads
- Responsive, redesigned login and chat experience
- Malformed `localStorage` session recovery

## Screenshots

### Authentication

<img width="954" alt="Login and signup page" src="https://github.com/shalini47ch/chit-chat-frontend/assets/60210475/14f5e6ab-fe38-4bbf-9628-16a3c46b703f">

<img width="957" alt="Authentication page" src="https://github.com/shalini47ch/chit-chat-frontend/assets/60210475/2d708b69-b854-4261-a2f8-db95e797e493">

### Chat and notifications

<img width="952" alt="Chat notifications" src="https://github.com/shalini47ch/chit-chat-frontend/assets/60210475/19624f51-ba92-41f0-9ebc-80f62007d7c6">

<img width="958" alt="Chat interface" src="https://github.com/shalini47ch/chit-chat-frontend/assets/60210475/af3794f3-9e13-453e-bc33-e9cca4499a86">

### User search

<img width="233" alt="User search" src="https://github.com/shalini47ch/chit-chat-frontend/assets/60210475/ba74c488-1350-48e9-b429-2fe8ca1a0216">

### Group chat

<img width="959" alt="Create group chat" src="https://github.com/shalini47ch/chit-chat-frontend/assets/60210475/ecc88062-8491-4e12-b3ab-7700842291d6">

<img width="958" alt="Manage group chat" src="https://github.com/shalini47ch/chit-chat-frontend/assets/60210475/44273b86-9a78-4e71-bf67-f3f63b2f4893">

<img width="338" alt="Group members" src="https://github.com/shalini47ch/chit-chat-frontend/assets/60210475/48d8203c-e26b-4bec-8f61-d70e8a31d2f8">

### User profile

<img width="958" alt="User profile" src="https://github.com/shalini47ch/chit-chat-frontend/assets/60210475/2d792130-bd48-4546-a873-f02dd0849056">

## Tech stack

- React 18
- Create React App
- Chakra UI
- React Router
- Axios
- Socket.IO Client
- Cloudinary
- Vercel

## API configuration

The frontend uses `/api` paths and sends them to the deployed backend. Axios is configured with `REACT_APP_API_URL`, while Vercel rewrites `/api/:path*` to the backend deployment.

Create a local environment file from the example:

```bash
cp .env.example .env
```

```env
REACT_APP_API_URL=https://chit-chat-ashen-three.vercel.app
```

The API URL is configurable for local or alternate deployments. For Vercel, the existing `vercel.json` proxy can be used so browser requests stay on the frontend domain.

## Running locally

1. Start the backend from [shalini47ch/chit-chat](https://github.com/shalini47ch/chit-chat).
2. Install dependencies:

```bash
npm install
```

3. Copy `.env.example` to `.env` and set `REACT_APP_API_URL` if needed.
4. Start the frontend:

```bash
npm start
```

The app will open on `http://localhost:3000`.

## Available scripts

```bash
npm start     # Start the development server
npm run build # Create an optimized production build
npm test      # Run the test runner
```

## Recent updates

- Redesigned the authentication and chat interfaces for desktop and mobile.
- Fixed frontend API and image URL handling.
- Added a shared API URL configuration and removed hard-coded frontend-origin routing mistakes.
- Added Vercel rewrites that proxy `/api/*` to the deployed backend.
- Updated authentication and signup flows.
- Improved chat, notification, and session-state handling.
- Added recovery for invalid saved user data in `localStorage`.
