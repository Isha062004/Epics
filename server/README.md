# Server Setup Guide

## Installation

1. Install dependencies:
```bash
npm install
```

## Configuration

Create a `.env` file with the following variables:
```
MONGODB_URI=mongodb://localhost:27017/auth_db
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

## Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

## API Routes

All routes are prefixed with `/api/auth`

- `POST /signup` - Register new user
- `POST /login` - Login user
- `GET /me` - Get current user profile

## Database Models

### User Schema
- **name** (String, required) - User's full name
- **email** (String, required, unique) - User's email
- **address** (String, required) - User's address
- **password** (String, required) - Hashed password
- **timestamps** - Created and updated dates

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ORM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - CORS middleware
- **dotenv** - Environment variables
- **validator** - Input validation

## Features

✅ Secure password hashing with bcryptjs
✅ JWT token authentication
✅ Email validation
✅ Duplicate email prevention
✅ Password confirmation
✅ Error handling and validation

## Port

Default port: 5000
