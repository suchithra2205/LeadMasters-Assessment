import React from 'react';

const ExamResults = ({ results, onTakeNewExam }) => {
  const { score, totalQuestions, percentage, timeTaken, submittedAt } = results;

  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A+', color: '#28a745' };
    if (percentage >= 80) return { grade: 'A', color: '#28a745' };
    if (percentage >= 70) return { grade: 'B', color: '#17a2b8' };
    if (percentage >= 60) return { grade: 'C', color: '#ffc107' };
    if (percentage >= 50) return { grade: 'D', color: '#fd7e14' };
    return { grade: 'F', color: '#dc3545' };
  };

  const gradeInfo = getGrade(percentage);

  return (
    <div className="container">
      <div className="card">
        <div className="results-container">
          <h2 style={{ marginBottom: '2rem', color: '#333' }}>
            Exam Results
          </h2>

          <div className="score-display">
            {score}/{totalQuestions}
          </div>

          <div className="percentage" style={{ color: gradeInfo.color }}>
            {percentage}%
          </div>

          <div style={{ 
            fontSize: '3rem', 
            fontWeight: 'bold', 
            color: gradeInfo.color,
            marginBottom: '2rem'
          }}>
            {gradeInfo.grade}
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{score}</div>
              <div className="stat-label">Correct Answers</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{totalQuestions - score}</div>
              <div className="stat-label">Incorrect Answers</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{timeTaken}</div>
              <div className="stat-label">Minutes Taken</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">
                {new Date(submittedAt).toLocaleDateString()}
              </div>
              <div className="stat-label">Date Submitted</div>
            </div>
          </div>

          <div style={{ 
            marginTop: '2rem', 
            padding: '1.5rem', 
            backgroundColor: '#f8f9fa', 
            borderRadius: '8px',
            textAlign: 'left'
          }}>
            <h4 style={{ marginBottom: '1rem', color: '#333' }}>Performance Summary:</h4>
            <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#666' }}>
              <li>You answered {score} out of {totalQuestions} questions correctly</li>
              <li>Your accuracy rate is {percentage}%</li>
              <li>You completed the exam in {timeTaken} minutes</li>
              <li>Your grade is {gradeInfo.grade}</li>
            </ul>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <button
              className="btn"
              onClick={onTakeNewExam}
              style={{ marginRight: '1rem' }}
            >
              Take Another Exam
            </button>
            
            <button
              className="btn btn-secondary"
              onClick={() => window.location.href = '/'}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamResults; 