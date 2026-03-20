import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header glass-panel">
      <div className="logo-container">
        <div className="logo-icon"></div>
        <h1 className="logo-text">Veritas <span className="highlight">AI</span></h1>
      </div>
      <nav className="nav-links">
        <a href="#about" className="nav-link">About</a>
        <a href="#features" className="nav-link">Features</a>
        <a href="#pricing" className="nav-link">Pricing</a>
      </nav>
      <div className="header-actions">
        <button className="glass-button">Log In</button>
        <button className="glass-button primary">Sign Up</button>
      </div>
    </header>
  );
};

export default Header;
