const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true
  },
  options: {
    A: {
      type: String,
      required: [true, 'Option A is required'],
      trim: true
    },
    B: {
      type: String,
      required: [true, 'Option B is required'],
      trim: true
    },
    C: {
      type: String,
      required: [true, 'Option C is required'],
      trim: true
    },
    D: {
      type: String,
      required: [true, 'Option D is required'],
      trim: true
    }
  },
  correctAnswer: {
    type: String,
    required: [true, 'Correct answer is required'],
    enum: ['A', 'B', 'C', 'D']
  },
  category: {
    type: String,
    default: 'General'
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Question', questionSchema); 