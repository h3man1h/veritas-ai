import React, { useEffect, useState } from 'react';
import './AnalysisProgress.css';

const AnalysisProgress = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Extracting text content...');

  useEffect(() => {
    const totalTime = 4000; // 4 seconds total mock analysis
    const intervalTime = 50; 
    const steps = totalTime / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = (currentStep / steps) * 100;
      setProgress(currentProgress);

      if (currentProgress < 30) {
        setStatusText('Extracting text content...');
      } else if (currentProgress < 60) {
        setStatusText('Running deep semantic analysis...');
      } else if (currentProgress < 90) {
        setStatusText('Querying global database...');
      } else {
        setStatusText('Generating authenticity report...');
      }

      if (currentStep >= steps) {
        clearInterval(timer);
        onComplete();
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <section className="analysis-section">
      <div className="analysis-card glass-panel">
        <div className="scanning-animation">
          <div className="scanner-line"></div>
          <div className="document-mock">📄 ✨</div>
        </div>
        <h2 className="analysis-title">Analyzing Document</h2>
        <p className="analysis-status">{statusText}</p>
        
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="progress-percentage">{Math.round(progress)}%</div>
      </div>
    </section>
  );
};

export default AnalysisProgress;
