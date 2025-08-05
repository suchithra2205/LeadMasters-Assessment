import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = ({ onStartExam, onViewResults }) => {
  const { user, logout } = useAuth();
  const [examHistory, setExamHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExamHistory();
  }, []);

  const fetchExamHistory = async () => {
    try {
      const response = await fetch('/api/exam/results', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setExamHistory(data.results || []);
      }
    } catch (error) {
      console.error('Failed to fetch exam history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h2 style={{ color: '#333', marginBottom: '0.5rem' }}>
              Welcome, {user?.name}!
            </h2>
            <p style={{ color: '#666', margin: 0 }}>
              Ready to take your exam?
            </p>
          </div>
          <button
            className="btn btn-secondary"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

        <div style={{ 
          backgroundColor: '#f8f9fa', 
          padding: '2rem', 
          borderRadius: '12px',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>
            Exam Information
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>
                10
              </div>
              <div style={{ color: '#666' }}>Questions</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>
                30
              </div>
              <div style={{ color: '#666' }}>Minutes</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>
                MCQ
              </div>
              <div style={{ color: '#666' }}>Format</div>
            </div>
          </div>
          
          <button
            className="btn"
            onClick={onStartExam}
            style={{ fontSize: '18px', padding: '15px 30px' }}
          >
            Start Exam
          </button>
        </div>

        {examHistory.length > 0 && (
          <div>
            <h3 style={{ color: '#333', marginBottom: '1rem' }}>
              Recent Exam Results
            </h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1rem'
            }}>
              {examHistory.slice(0, 3).map((exam, index) => (
                <div
                  key={index}
                  style={{
                    backgroundColor: '#f8f9fa',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    border: '1px solid #e9ecef'
                  }}
                >
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#333' }}>
                      Score: {exam.score}/{exam.totalQuestions}
                    </div>
                    <div style={{ 
                      fontSize: '1.1rem', 
                      fontWeight: 'bold',
                      color: exam.percentage >= 70 ? '#28a745' : '#dc3545'
                    }}>
                      {exam.percentage}%
                    </div>
                  </div>
                  <div style={{ color: '#666', fontSize: '0.9rem' }}>
                    Completed on {new Date(exam.submittedAt).toLocaleDateString()}
                  </div>
                  <div style={{ color: '#666', fontSize: '0.9rem' }}>
                    Time taken: {exam.timeTaken} minutes
                  </div>
                </div>
              ))}
            </div>
            
            {examHistory.length > 3 && (
              <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <button
                  className="btn btn-secondary"
                  onClick={onViewResults}
                >
                  View All Results
                </button>
              </div>
            )}
          </div>
        )}

        <div style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          backgroundColor: '#e7f3ff', 
          borderRadius: '8px',
          border: '1px solid #b3d9ff'
        }}>
          <h4 style={{ color: '#0056b3', marginBottom: '1rem' }}>
            📝 Exam Instructions
          </h4>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#0056b3' }}>
            <li>You have 30 minutes to complete the exam</li>
            <li>Each question has 4 multiple choice options</li>
            <li>You can navigate between questions using Previous/Next buttons</li>
            <li>The exam will auto-submit when time runs out</li>
            <li>You can review your answers before final submission</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 