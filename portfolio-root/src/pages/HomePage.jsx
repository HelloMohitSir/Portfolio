import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div style={{padding: '2rem 0', textAlign: 'center'}}>
      <h2 style={{fontSize: '2.5rem', marginBottom: '1rem', color: '#0b1a2e'}}>
        Welcome to My Portfolio
      </h2>
      <p style={{fontSize: '1.2rem', color: '#475569', maxWidth: '600px', margin: '0 auto 2rem'}}>
        I'm a passionate React developer creating amazing web experiences. 
        Explore my projects below or visit the projects page to see all my work.
      </p>
      <div style={{display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap'}}>
        <Link to="/projects" style={{
          padding: '0.8rem 2rem',
          background: '#2563eb',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '40px',
          fontWeight: '500'
        }}>
          View All Projects
        </Link>
        <a href="https://github.com/HelloMohitSir" target="_blank" rel="noopener noreferrer" style={{
          padding: '0.8rem 2rem',
          background: '#f1f5f9',
          color: '#0b1a2e',
          textDecoration: 'none',
          borderRadius: '40px',
          fontWeight: '500'
        }}>
          <i className="fab fa-github"></i> GitHub
        </a>
      </div>
    </div>
  );
}

export default HomePage;
