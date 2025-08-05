# Exam Taking Application

A full-stack exam-taking interface built with React.js, Node.js, Express.js, and MongoDB. This application allows students to register, login, take exams with randomized questions, and view their results.

## Features

- User registration and login with JWT authentication
- Start Exam interface with randomized questions
- Multiple choice questions with navigation (Next/Previous)
- Countdown timer (30 minutes) with auto-submit
- Submit exam functionality with score calculation
- Result display page
- Responsive and clean UI

## Technology Stack

- **Frontend**: React.js with hooks and functional components
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: CSS with modern design

## Project Structure

```
exam-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── utils/
│   │   └── App.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   └── server.js
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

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
   ```

4. Start the server:
   ```bash
   npm start
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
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

## API Documentation

### Authentication Endpoints

#### Register User
- **POST** `/api/auth/register`
- **Body**: 
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

#### Login User
- **POST** `/api/auth/login`
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

### Exam Endpoints

#### Get Random Questions
- **GET** `/api/exam/questions`
- **Headers**: `Authorization: Bearer <token>`

#### Submit Exam
- **POST** `/api/exam/submit`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "answers": [
      {
        "questionId": "question_id_1",
        "selectedOption": "A"
      }
    ]
  }
  ```

#### Get Exam Results
- **GET** `/api/exam/results`
- **Headers**: `Authorization: Bearer <token>`

## Testing with Postman

Import the following collection into Postman:

```json
{
  "info": {
    "name": "Exam App API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Register",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Test User\",\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\"\n}"
        },
        "url": {
          "raw": "http://localhost:5000/api/auth/register",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["api", "auth", "register"]
        }
      }
    },
    {
      "name": "Login",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\"\n}"
        },
        "url": {
          "raw": "http://localhost:5000/api/auth/login",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["api", "auth", "login"]
        }
      }
    },
    {
      "name": "Get Questions",
      "request": {
        "method": "GET",
        "header": [
          {
            "key": "Authorization",
            "value": "Bearer {{token}}"
          }
        ],
        "url": {
          "raw": "http://localhost:5000/api/exam/questions",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["api", "exam", "questions"]
        }
      }
    },
    {
      "name": "Submit Exam",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          },
          {
            "key": "Authorization",
            "value": "Bearer {{token}}"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"answers\": [\n    {\n      \"questionId\": \"question_id_1\",\n      \"selectedOption\": \"A\"\n    }\n  ]\n}"
        },
        "url": {
          "raw": "http://localhost:5000/api/exam/submit",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["api", "exam", "submit"]
        }
      }
    },
    {
      "name": "Get Results",
      "request": {
        "method": "GET",
        "header": [
          {
            "key": "Authorization",
            "value": "Bearer {{token}}"
          }
        ],
        "url": {
          "raw": "http://localhost:5000/api/exam/results",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["api", "exam", "results"]
        }
      }
    }
  ]
}
```

## Usage

1. Register a new account or login with existing credentials
2. Click "Start Exam" to begin the assessment
3. Navigate through questions using Next/Previous buttons
4. The timer will automatically submit the exam when time runs out
5. View your results and score after submission

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- Input validation and sanitization

## Development Notes

- The application uses React hooks for state management
- Backend follows RESTful API design principles
- MongoDB is used for data persistence
- Responsive design works on desktop and mobile devices 