const express = require('express');
const { protect } = require('../middleware/auth');
const {
  getQuestions,
  submitExam,
  getResults,
  getExamResult,
} = require('../controllers/examController');

const router = express.Router();

// All routes are protected
router.use(protect);

// Routes
router.get('/questions', getQuestions);
router.post('/submit', submitExam);
router.get('/results', getResults);
router.get('/results/:examId', getExamResult);

module.exports = router; 