import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import ExamInterface from './components/ExamInterface';
import ExamResults from './components/ExamResults';
import ResultsHistory from './components/ResultsHistory';

const AppContent = () => {
  const { isAuthenticated, loading } = useAuth();
  const [currentView, setCurrentView] = useState('auth');
  const [showRegister, setShowRegister] = useState(false);
  const [examResults, setExamResults] = useState(null);

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h3>Loading...</h3>
            <p>Please wait while we initialize the application.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container">
        <div style={{ 
          textAlign: 'center', 
          marginTop: '4rem', 
          marginBottom: '2rem' 
        }}>
          <h1 style={{ 
            color: 'white', 
            fontSize: '3rem', 
            marginBottom: '1rem',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            📝 Exam App
          </h1>
          <p style={{ 
            color: 'white', 
            fontSize: '1.2rem',
            textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
          }}>
            Take your exams with confidence
          </p>
        </div>
        
        {showRegister ? (
          <Register onSwitchToLogin={() => setShowRegister(false)} />
        ) : (
          <Login onSwitchToRegister={() => setShowRegister(true)} />
        )}
      </div>
    );
  }

  // Render different views based on current state
  switch (currentView) {
    case 'exam':
      return (
        <ExamInterface 
          onExamComplete={(results) => {
            setExamResults(results);
            setCurrentView('results');
          }}
        />
      );
    
    case 'results':
      return (
        <ExamResults 
          results={examResults}
          onTakeNewExam={() => {
            setExamResults(null);
            setCurrentView('exam');
          }}
        />
      );
    
    case 'history':
      return (
        <ResultsHistory 
          onBackToDashboard={() => setCurrentView('dashboard')}
        />
      );
    
    case 'dashboard':
    default:
      return (
        <Dashboard 
          onStartExam={() => setCurrentView('exam')}
          onViewResults={() => setCurrentView('history')}
        />
      );
  }
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App; 