# Authentication App - Full Stack

A modern, stylish login and signup application built with React, Node.js, Express, and MongoDB. Features a sleek black and white theme with smooth hover effects and professional UI design.

## Features

✅ **User Authentication**
- Secure login and signup functionality
- Password hashing with bcryptjs
- JWT token-based authentication
- Input validation and error handling

✅ **Modern UI/UX**
- Black and white minimalist theme
- Smooth hover effects and transitions
- Fully responsive design
- Professional animations

✅ **Database**
- MongoDB integration for user data storage
- Mongoose ORM for schema management
- Secure password storage

## Project Structure

```
epics/
├── server/                 # Node.js backend
│   ├── models/
│   │   └── User.js        # User schema
│   ├── routes/
│   │   └── auth.js        # Authentication routes
│   ├── server.js          # Main server file
│   ├── package.json
│   └── .env               # Environment variables
│
└── client/                 # React frontend
    ├── src/
    │   ├── components/
    │   │   ├── AuthContainer.js    # Main auth container
    │   │   ├── LoginForm.js         # Login form
    │   │   └── SignupForm.js        # Signup form
    │   ├── styles/
    │   │   ├── AuthContainer.css    # Container styles
    │   │   └── Form.css             # Form styles
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── public/
    │   └── index.html
    └── package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   Edit the `.env` file in the server directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/auth_db
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   PORT=5000
   NODE_ENV=development
   ```

   **For MongoDB Atlas (cloud):**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/auth_db?retryWrites=true&w=majority
   ```

4. **Start the backend server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. **In a new terminal, navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm start
   ```

   The app will open at `http://localhost:3000`

## API Endpoints

### POST /api/auth/signup
Register a new user

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "address": "123 Main St, City",
  "password": "SecurePass123",
  "confirmPassword": "SecurePass123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "address": "123 Main St, City"
  }
}
```

### POST /api/auth/login
Login an existing user

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Logged in successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "address": "123 Main St, City"
  }
}
```

### GET /api/auth/me
Get current user (requires authentication token)

**Headers:**
```
Authorization: Bearer jwt_token_here
```

## Design Features

### Color Scheme
- **Primary:** Black (#000000, #1a1a1a)
- **Secondary:** White (#ffffff, #f9f9f9)
- **Accent:** Dark grays (#333333, #666666)
- **Background Gradient:** Dark gradient background

### UI Elements
- Clean input fields with focus states
- Smooth button transitions and hover effects
- Success and error message animations
- Loading states with disabled inputs
- Responsive design for mobile devices

## Styling Details

### Hover Effects
- Form inputs: Border color change and shadow on focus
- Buttons: Subtle upward movement on hover with enhanced shadow
- Toggle buttons: Text decoration and color change

### Responsive Design
- Mobile-optimized layout
- Adaptive padding and font sizes
- Touch-friendly button sizes
- Flexible card width

## Development

### Running Both Servers Simultaneously

**Option 1: Using two terminal windows**
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm start
```

**Option 2: Using npm concurrently (from root)**
- Install concurrently: `npm install concurrently`
- Create scripts in root package.json

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally with `mongod` command
- Or update the `MONGODB_URI` in `.env` to use MongoDB Atlas

### Port Already in Use
- Backend default port: 5000
- Frontend default port: 3000
- To change, modify `.env` for backend or use `PORT=3001 npm start` for frontend

### CORS Issues
- Backend is configured to accept requests from `http://localhost:3000`
- Update CORS settings in `server.js` if needed

### Dependencies Not Installing
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

## Security Notes

⚠️ **Important for Production:**
1. Change `JWT_SECRET` in `.env` to a strong random string
2. Enable HTTPS
3. Add rate limiting to prevent brute force attacks
4. Implement password reset functionality
5. Add email verification
6. Use environment variables for sensitive data

## License

MIT License

## Support

For issues or questions, please create an issue in the repository.
