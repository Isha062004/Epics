# Client Setup Guide

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the App

Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Available Scripts

- `npm start` - Runs development server
- `npm build` - Creates production build
- `npm test` - Runs tests
- `npm eject` - Ejects from Create React App

## Features

✅ Modern login and signup forms
✅ Form validation and error messages
✅ Loading states during authentication
✅ Token-based authentication
✅ Responsive design
✅ Black and white theme with hover effects

## Components

### AuthContainer
Main container component that manages auth state and form switching

### LoginForm
Login form with email and password fields

### SignupForm
Signup form with name, email, address, password, and confirm password fields

## Styling

- **AuthContainer.css** - Main layout and typography
- **Form.css** - Form elements and interactive states

## API Integration

The app makes requests to the backend at `http://localhost:5000`

Endpoints used:
- `POST /api/auth/login` - Login
- `POST /api/auth/signup` - Register

## Browser Support

- Chrome
- Firefox
- Safari
- Edge

## Notes

- Auth tokens are stored in localStorage
- User data is stored in localStorage after login
- Redirect to dashboard after successful authentication

## Troubleshooting

If the backend is not running, you'll see connection errors. Ensure the server is running on port 5000 before starting the frontend.
