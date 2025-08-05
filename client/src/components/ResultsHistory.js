import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const ResultsHistory = ({ onBackToDashboard }) => {
  const [examHistory, setExamHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedExam, setSelectedExam] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const { token } = useAuth();

  useEffect(() => {
    fetchExamHistory();
  }, []);

  const fetchExamHistory = async () => {
    try {
      const response = await fetch('/api/exam/results', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setExamHistory(data.results || []);
      } else {
        setError('Failed to fetch exam history');
      }
    } catch (error) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const fetchExamDetails = async (examId) => {
    try {
      const response = await fetch(`/api/exam/results/${examId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSelectedExam(data);
        setShowDetails(true);
      } else {
        setError('Failed to fetch exam details');
      }
    } catch (error) {
      setError('Network error');
    }
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A+', color: '#28a745' };
    if (percentage >= 80) return { grade: 'A', color: '#28a745' };
    if (percentage >= 70) return { grade: 'B', color: '#17a2b8' };
    if (percentage >= 60) return { grade: 'C', color: '#ffc107' };
    if (percentage >= 50) return { grade: 'D', color: '#fd7e14' };
    return { grade: 'F', color: '#dc3545' };
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h3>Loading Results...</h3>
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
          <button className="btn" onClick={onBackToDashboard}>
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (examHistory.length === 0) {
    return (
      <div className="container">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h3>No Exam Results Found</h3>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
              You haven't taken any exams yet.
            </p>
            <button className="btn" onClick={onBackToDashboard}>
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showDetails && selectedExam) {
    return (
      <div className="container">
        <div className="card">
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '2rem'
          }}>
            <h2>Exam Details</h2>
            <button
              className="btn btn-secondary"
              onClick={() => setShowDetails(false)}
            >
              Back to Results
            </button>
          </div>

          <div className="results-container">
            <div className="score-display">
              {selectedExam.score}/{selectedExam.totalQuestions}
            </div>
            <div className="percentage">
              {selectedExam.percentage}%
            </div>
            <div style={{ 
              fontSize: '2rem', 
              fontWeight: 'bold', 
              color: getGrade(selectedExam.percentage).color,
              marginBottom: '2rem'
            }}>
              {getGrade(selectedExam.percentage).grade}
            </div>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <h3>Question Details</h3>
            {selectedExam.questions.map((question, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: '#f8f9fa',
                  padding: '1.5rem',
                  borderRadius: '8px',
                  marginBottom: '1rem',
                  border: question.isCorrect ? '2px solid #28a745' : '2px solid #dc3545'
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem'
                }}>
                  <h4 style={{ margin: 0 }}>Question {index + 1}</h4>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    color: 'white',
                    backgroundColor: question.isCorrect ? '#28a745' : '#dc3545'
                  }}>
                    {question.isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
                
                <p style={{ marginBottom: '1rem', fontWeight: '600' }}>
                  {question.question}
                </p>
                
                <div style={{ marginBottom: '1rem' }}>
                  <p style={{ margin: '0.5rem 0', color: '#666' }}>
                    <strong>Your Answer:</strong> {question.selectedAnswer || 'Not answered'}
                  </p>
                  <p style={{ margin: '0.5rem 0', color: '#28a745' }}>
                    <strong>Correct Answer:</strong> {question.correctAnswer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          <h2>Exam Results History</h2>
          <button
            className="btn btn-secondary"
            onClick={onBackToDashboard}
          >
            Back to Dashboard
          </button>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '1.5rem'
        }}>
          {examHistory.map((exam, index) => {
            const gradeInfo = getGrade(exam.percentage);
            return (
              <div
                key={index}
                style={{
                  backgroundColor: '#f8f9fa',
                  padding: '1.5rem',
                  borderRadius: '12px',
                  border: '1px solid #e9ecef',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
                onClick={() => fetchExamDetails(exam.examId)}
              >
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem'
                }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333' }}>
                    {exam.score}/{exam.totalQuestions}
                  </div>
                  <div style={{ 
                    fontSize: '1.2rem', 
                    fontWeight: 'bold',
                    color: gradeInfo.color
                  }}>
                    {exam.percentage}%
                  </div>
                </div>
                
                <div style={{ 
                  fontSize: '2rem', 
                  fontWeight: 'bold', 
                  color: gradeInfo.color,
                  textAlign: 'center',
                  marginBottom: '1rem'
                }}>
                  {gradeInfo.grade}
                </div>
                
                <div style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  <strong>Date:</strong> {new Date(exam.submittedAt).toLocaleDateString()}
                </div>
                <div style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  <strong>Time:</strong> {new Date(exam.submittedAt).toLocaleTimeString()}
                </div>
                <div style={{ color: '#666', fontSize: '0.9rem' }}>
                  <strong>Duration:</strong> {exam.timeTaken} minutes
                </div>
                
                <div style={{ 
                  textAlign: 'center', 
                  marginTop: '1rem',
                  color: '#667eea',
                  fontSize: '0.9rem',
                  fontWeight: '600'
                }}>
                  Click to view details →
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ResultsHistory; 