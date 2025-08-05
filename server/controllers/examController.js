const Question = require('../models/Question');
const Exam = require('../models/Exam');

// @desc    Get random questions for exam
// @route   GET /api/exam/questions
// @access  Private
const getQuestions = async (req, res) => {
  try {
    // Get 10 random questions
    const questions = await Question.aggregate([
      { $sample: { size: 10 } }
    ]);

    if (questions.length === 0) {
      return res.status(404).json({ message: 'No questions available' });
    }

    res.json({
      questions: questions.map(q => ({
        _id: q._id,
        question: q.question,
        options: q.options,
        category: q.category,
        difficulty: q.difficulty
      })),
      totalQuestions: questions.length
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Submit exam
// @route   POST /api/exam/submit
// @access  Private
const submitExam = async (req, res) => {
  try {
    const { answers, timeTaken } = req.body;
    const userId = req.user._id;

    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ message: 'Invalid answers format' });
    }

    // Get questions with correct answers
    const questionIds = answers.map(answer => answer.questionId);
    const questions = await Question.find({ _id: { $in: questionIds } });

    // Create exam questions array with answers
    const examQuestions = questions.map(question => {
      const userAnswer = answers.find(answer => 
        answer.questionId.toString() === question._id.toString()
      );
      
      return {
        question: question._id,
        selectedAnswer: userAnswer ? userAnswer.selectedOption : null,
        isCorrect: userAnswer ? userAnswer.selectedOption === question.correctAnswer : false
      };
    });

    // Create exam record
    const exam = new Exam({
      user: userId,
      questions: examQuestions,
      totalQuestions: questions.length,
      timeTaken: timeTaken || 0,
      status: 'completed'
    });

    await exam.save();

    // Calculate results
    const correctAnswers = examQuestions.filter(q => q.isCorrect).length;
    const percentage = (correctAnswers / questions.length) * 100;

    res.json({
      examId: exam._id,
      score: correctAnswers,
      totalQuestions: questions.length,
      percentage: percentage.toFixed(2),
      timeTaken: timeTaken || 0,
      submittedAt: exam.submittedAt
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get exam results
// @route   GET /api/exam/results
// @access  Private
const getResults = async (req, res) => {
  try {
    const userId = req.user._id;

    const exams = await Exam.find({ user: userId, status: 'completed' })
      .sort({ createdAt: -1 })
      .limit(10);

    if (exams.length === 0) {
      return res.status(404).json({ message: 'No exam results found' });
    }

    const results = exams.map(exam => ({
      examId: exam._id,
      score: exam.score,
      totalQuestions: exam.totalQuestions,
      percentage: exam.percentage,
      timeTaken: exam.timeTaken,
      submittedAt: exam.submittedAt
    }));

    res.json({ results });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get specific exam result with details
// @route   GET /api/exam/results/:examId
// @access  Private
const getExamResult = async (req, res) => {
  try {
    const { examId } = req.params;
    const userId = req.user._id;

    const exam = await Exam.findOne({ _id: examId, user: userId })
      .populate('questions.question');

    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    const detailedResults = exam.questions.map(q => ({
      question: q.question.question,
      options: q.question.options,
      selectedAnswer: q.selectedAnswer,
      correctAnswer: q.question.correctAnswer,
      isCorrect: q.isCorrect
    }));

    res.json({
      examId: exam._id,
      score: exam.score,
      totalQuestions: exam.totalQuestions,
      percentage: exam.percentage,
      timeTaken: exam.timeTaken,
      submittedAt: exam.submittedAt,
      questions: detailedResults
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getQuestions,
  submitExam,
  getResults,
  getExamResult
}; 