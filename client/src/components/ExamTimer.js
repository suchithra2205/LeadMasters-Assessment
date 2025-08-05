import React, { useState, useEffect } from 'react';

const ExamTimer = ({ duration = 30, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(duration * 60); // Convert to seconds
  const [isWarning, setIsWarning] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1;
        
        // Show warning when 5 minutes remaining
        if (newTime === 300) {
          setIsWarning(true);
        }
        
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getTimerColor = () => {
    if (timeLeft <= 300) { // 5 minutes or less
      return '#dc3545'; // Red
    } else if (timeLeft <= 600) { // 10 minutes or less
      return '#ffc107'; // Yellow
    }
    return '#28a745'; // Green
  };

  return (
    <div style={{ 
      position: 'fixed', 
      top: '20px', 
      right: '20px', 
      zIndex: 1000,
      textAlign: 'center'
    }}>
      {isWarning && timeLeft <= 300 && (
        <div className="alert alert-warning" style={{ marginBottom: '10px' }}>
          ⚠️ Only 5 minutes remaining!
        </div>
      )}
      
      <div 
        className="timer"
        style={{ 
          backgroundColor: getTimerColor(),
          fontSize: '20px',
          fontWeight: 'bold',
          padding: '12px 20px',
          borderRadius: '25px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}
      >
        ⏰ {formatTime(timeLeft)}
      </div>
    </div>
  );
};

export default ExamTimer; 