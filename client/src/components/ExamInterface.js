import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ExamTimer from './ExamTimer';

const ExamInterface = ({ onExamComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [examStartTime, setExamStartTime] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    fetchQuestions();
    setExamStartTime(Date.now());
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await fetch('/api/exam/questions', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setQuestions(data.questions);
        setLoading(false);
      } else {
        setError('Failed to fetch questions');
        setLoading(false);
      }
    } catch (error) {
      setError('Network error');
      setLoading(false);
    }
  };

  const handleAnswerSelect = (questionId, selectedOption) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: selectedOption
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (window.confirm('Are you sure you want to submit the exam? You cannot change your answers after submission.')) {
      await submitExam();
    }
  };

  const submitExam = async () => {
    setSubmitting(true);
    
    try {
      const timeTaken = examStartTime ? Math.round((Date.now() - examStartTime) / 60000) : 0;
      
      const answersArray = Object.entries(answers).map(([questionId, selectedOption]) => ({
        questionId,
        selectedOption
      }));

      const response = await fetch('/api/exam/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          answers: answersArray,
          timeTaken
        })
      });

      if (response.ok) {
        const result = await response.json();
        onExamComplete(result);
      } else {
        setError('Failed to submit exam');
      }
    } catch (error) {
      setError('Network error during submission');
    } finally {
      setSubmitting(false);
    }
  };

  const handleTimeUp = () => {
    alert('Time is up! Your exam will be submitted automatically.');
    submitExam();
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h3>Loading Exam...</h3>
            <p>Please wait while we prepare your questions.</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="card">
          <div className="alert alert-danger">
            {error}
          </div>
          <button className="btn" onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="container">
        <div className="card">
          <div className="alert alert-warning">
            No questions available for the exam.
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const answeredQuestions = Object.keys(answers).length;
  const progress = (answeredQuestions / questions.length) * 100;

  return (
    <div className="container">
      <ExamTimer duration={30} onTimeUp={handleTimeUp} />
      
      <div className="card">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <h2>Exam in Progress</h2>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '14px', color: '#666', marginBottom: '0.5rem' }}>
              Question {currentQuestionIndex + 1} of {questions.length}
            </div>
            <div style={{ 
              width: '200px', 
              height: '8px', 
              backgroundColor: '#e9ecef', 
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${progress}%`,
                height: '100%',
                backgroundColor: '#28a745',
                transition: 'width 0.3s ease'
              }}></div>
            </div>
          </div>
        </div>

        <div className="question-container">
          <div className="question-text">
            {currentQuestion.question}
          </div>

          <div className="options-container">
            {Object.entries(currentQuestion.options).map(([option, text]) => (
              <div
                key={option}
                className={`option ${answers[currentQuestion._id] === option ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(currentQuestion._id, option)}
              >
                <span className="option-label">{option}.</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="navigation-buttons">
          <button
            className="btn btn-secondary"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            ← Previous
          </button>

          {currentQuestionIndex === questions.length - 1 ? (
            <button
              className="btn btn-success"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Exam'}
            </button>
          ) : (
            <button
              className="btn"
              onClick={handleNext}
            >
              Next →
            </button>
          )}
        </div>

        <div style={{ 
          marginTop: '2rem', 
          padding: '1rem', 
          backgroundColor: '#f8f9fa', 
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, color: '#666' }}>
            Progress: {answeredQuestions} of {questions.length} questions answered
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExamInterface; 