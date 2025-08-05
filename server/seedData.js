const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('./models/Question');

// Load env vars
dotenv.config();

// Sample questions data
const sampleQuestions = [
  {
    question: "What is the capital of France?",
    options: {
      A: "London",
      B: "Berlin",
      C: "Paris",
      D: "Madrid"
    },
    correctAnswer: "C",
    category: "Geography",
    difficulty: "Easy"
  },
  {
    question: "Which programming language is known as the 'language of the web'?",
    options: {
      A: "Python",
      B: "Java",
      C: "C++",
      D: "JavaScript"
    },
    correctAnswer: "D",
    category: "Programming",
    difficulty: "Easy"
  },
  {
    question: "What is the largest planet in our solar system?",
    options: {
      A: "Mars",
      B: "Saturn",
      C: "Jupiter",
      D: "Neptune"
    },
    correctAnswer: "C",
    category: "Science",
    difficulty: "Easy"
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: {
      A: "Charles Dickens",
      B: "William Shakespeare",
      C: "Jane Austen",
      D: "Mark Twain"
    },
    correctAnswer: "B",
    category: "Literature",
    difficulty: "Easy"
  },
  {
    question: "What is the chemical symbol for gold?",
    options: {
      A: "Ag",
      B: "Au",
      C: "Fe",
      D: "Cu"
    },
    correctAnswer: "B",
    category: "Chemistry",
    difficulty: "Medium"
  },
  {
    question: "Which of the following is a JavaScript framework?",
    options: {
      A: "Django",
      B: "React",
      C: "Flask",
      D: "Express"
    },
    correctAnswer: "B",
    category: "Programming",
    difficulty: "Medium"
  },
  {
    question: "What year did World War II end?",
    options: {
      A: "1943",
      B: "1944",
      C: "1945",
      D: "1946"
    },
    correctAnswer: "C",
    category: "History",
    difficulty: "Medium"
  },
  {
    question: "What is the square root of 144?",
    options: {
      A: "10",
      B: "11",
      C: "12",
      D: "13"
    },
    correctAnswer: "C",
    category: "Mathematics",
    difficulty: "Easy"
  },
  {
    question: "Which country is home to the kangaroo?",
    options: {
      A: "New Zealand",
      B: "Australia",
      C: "South Africa",
      D: "India"
    },
    correctAnswer: "B",
    category: "Geography",
    difficulty: "Easy"
  },
  {
    question: "What is the main component of the sun?",
    options: {
      A: "Liquid lava",
      B: "Molten iron",
      C: "Hot gases",
      D: "Solid rock"
    },
    correctAnswer: "C",
    category: "Science",
    difficulty: "Medium"
  },
  {
    question: "Which of the following is a database management system?",
    options: {
      A: "MongoDB",
      B: "Node.js",
      C: "React",
      D: "Express"
    },
    correctAnswer: "A",
    category: "Programming",
    difficulty: "Medium"
  },
  {
    question: "What is the largest ocean on Earth?",
    options: {
      A: "Atlantic Ocean",
      B: "Indian Ocean",
      C: "Arctic Ocean",
      D: "Pacific Ocean"
    },
    correctAnswer: "D",
    category: "Geography",
    difficulty: "Easy"
  },
  {
    question: "Who painted the Mona Lisa?",
    options: {
      A: "Vincent van Gogh",
      B: "Pablo Picasso",
      C: "Leonardo da Vinci",
      D: "Michelangelo"
    },
    correctAnswer: "C",
    category: "Art",
    difficulty: "Medium"
  },
  {
    question: "What is the speed of light?",
    options: {
      A: "299,792 km/s",
      B: "199,792 km/s",
      C: "399,792 km/s",
      D: "499,792 km/s"
    },
    correctAnswer: "A",
    category: "Physics",
    difficulty: "Hard"
  },
  {
    question: "Which programming paradigm does React follow?",
    options: {
      A: "Object-Oriented",
      B: "Functional",
      C: "Procedural",
      D: "Logic"
    },
    correctAnswer: "B",
    category: "Programming",
    difficulty: "Hard"
  }
];

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Seed the database
const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing questions
    await Question.deleteMany({});
    console.log('Cleared existing questions');
    
    // Insert sample questions
    await Question.insertMany(sampleQuestions);
    console.log('Sample questions inserted successfully');
    
    // Get count of questions
    const count = await Question.countDocuments();
    console.log(`Total questions in database: ${count}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase(); 