# Exam App Setup Guide

This guide will help you set up and run the Exam Taking Application.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Step 1: Database Setup

### Option A: Local MongoDB
1. Install MongoDB on your system
2. Start MongoDB service
3. Create a database named `exam-app`

### Option B: MongoDB Atlas
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string

## Step 2: Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the server directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/exam-app
   JWT_SECRET=your-secret-key-here
   PORT=5000
   NODE_ENV=development
   ```

   **Note:** If using MongoDB Atlas, replace the MONGODB_URI with your Atlas connection string.

4. Seed the database with sample questions:
   ```bash
   node seedData.js
   ```

5. Start the server:
   ```bash
   npm start
   ```

   The backend will run on `http://localhost:5000`

## Step 3: Frontend Setup

1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000`

## Step 4: Testing the Application

1. Open your browser and go to `http://localhost:3000`
2. Register a new account or login with existing credentials
3. Click "Start Exam" to begin the assessment
4. Complete the exam and view your results

## API Testing with Postman

1. Import the `Exam_App_API.postman_collection.json` file into Postman
2. Set the `base_url` variable to `http://localhost:5000`
3. Run the requests in the following order:
   - Health Check
   - Register User (or Login User)
   - Get Random Questions
   - Submit Exam
   - Get Exam Results

## Troubleshooting

### Common Issues:

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check your connection string in the `.env` file
   - Verify network connectivity if using Atlas

2. **Port Already in Use**
   - Change the PORT in the `.env` file
   - Kill processes using the default ports

3. **CORS Errors**
   - Ensure the backend is running on port 5000
   - Check that the frontend proxy is set correctly

4. **JWT Token Issues**
   - Verify the JWT_SECRET is set in the `.env` file
   - Check that the token is being sent in request headers

## Project Structure

```
exam-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # Authentication context
│   │   └── App.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Authentication middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── config/            # Database configuration
│   ├── seedData.js        # Database seeding script
│   └── server.js
├── README.md
├── setup.md
└── Exam_App_API.postman_collection.json
```

## Features Implemented

✅ User registration and login with JWT authentication
✅ Start Exam interface with randomized questions
✅ Multiple choice questions with navigation
✅ Countdown timer (30 minutes) with auto-submit
✅ Submit exam functionality with score calculation
✅ Result display page with detailed analysis
✅ Exam history and detailed results view
✅ Responsive and modern UI design
✅ Secure API endpoints with authentication
✅ Database integration with MongoDB
✅ Complete error handling and validation

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- Input validation and sanitization
- Secure token storage

## Performance Features

- Optimized database queries
- Efficient state management with React hooks
- Responsive design for all devices
- Fast loading times with modern CSS

The application is now ready for use! 🎉 