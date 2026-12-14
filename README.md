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
