import React from 'react';
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="portfolio-header">
      <div className="brand">
        <h1>
          <i className="fas fa-code"></i> Mohit<span style={{fontWeight: 300, color: '#2563eb'}}>·</span>Sir
        </h1>
        <div className="sub">
          <span><i className="fas fa-folder-open"></i> portfolio</span>
          <span><i className="fas fa-mobile-alt"></i> responsive</span>
          <span><i className="fas fa-github"></i> HelloMohitSir</span>
        </div>
      </div>
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <a href="https://github.com/HelloMohitSir" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-github"></i>
        </a>
      </nav>
    </header>
  );
}

export default Header;
