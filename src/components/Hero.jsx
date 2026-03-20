import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="badge glass-panel">✨ Uncover the truth with AI precision</div>
        <h1 className="hero-title">
          Ensure Authenticity with <br />
          <span className="gradient-text">Veritas AI</span>
        </h1>
        <p className="hero-subtitle">
          Advanced plagiarism detection powered by deep learning. Upload your documents or paste text to verify originality in seconds.
        </p>
      </div>
    </section>
  );
};

export default Hero;
