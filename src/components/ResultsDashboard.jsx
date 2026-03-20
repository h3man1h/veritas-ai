import React from 'react';
import './ResultsDashboard.css';

const ResultsDashboard = ({ onReset }) => {
  // Mock results
  const score = 12; // 12% similarity 
  const isGood = score < 20;

  return (
    <section className="results-section">
      <div className="dashboard-header glass-panel">
        <div className="score-container">
          <div className={`score-circle ${isGood ? 'good' : 'bad'}`}>
            <svg viewBox="0 0 36 36" className="circular-chart">
              <path className="circle-bg"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path className="circle"
                strokeDasharray={`${score}, 100`}
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="score-text">
              <span className="number">{score}%</span>
              <span className="label">Similarity</span>
            </div>
          </div>
          <div className="score-summary">
            <h2>{isGood ? 'Excellent Originality' : 'High Similarity Detected'}</h2>
            <p>This document appears to be <strong>{100 - score}% original</strong>. We found {score}% of the text matching external sources.</p>
          </div>
        </div>
        <button className="glass-button secondary-btn" onClick={onReset}>Scan Another</button>
      </div>

      <div className="dashboard-details">
        <div className="text-analysis glass-panel">
          <h3>Analyzed Text Snippet</h3>
          <div className="text-content">
            <p>
              The study of artificial intelligence has <span className="highlight-match">grown exponentially over the last decade</span>. 
              Researchers are constantly finding new ways to integrate machine learning into everyday applications. 
              However, ethical concerns regarding <span className="highlight-match">data privacy and algorithmic bias</span> remain a central topic of debate.
            </p>
          </div>
        </div>
        
        <div className="sources-panel glass-panel">
          <h3>Matched Sources</h3>
          <ul className="source-list">
            <li className="source-item">
              <div className="source-info">
                <span className="source-title">AI Research Journal - 2023</span>
                <span className="source-url">researchgate.net/...</span>
              </div>
              <span className="match-amount">7% match</span>
            </li>
            <li className="source-item">
              <div className="source-info">
                <span className="source-title">Ethics in Tech Blog</span>
                <span className="source-url">tech-ethics-now.org</span>
              </div>
              <span className="match-amount">5% match</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ResultsDashboard;
