import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="root-footer">
      <div>
        <i className="fas fa-crown" style={{color: '#2563eb'}}></i>
        <span> {currentYear} · Mohit Sir</span>
        <span style={{marginLeft: '1rem', background: '#eef4ff', padding: '0.1rem 0.8rem', borderRadius: '30px', fontSize: '0.8rem'}}>
          <i className="fas fa-sync-alt fa-fw"></i> dynamic
        </span>
      </div>
      <div className="social-links">
        <a href="https://github.com/HelloMohitSir" target="_blank" aria-label="github">
          <i className="fab fa-github"></i>
        </a>
        <a href="#" aria-label="linkedin">
          <i className="fab fa-linkedin-in"></i>
        </a>
        <a href="#" aria-label="twitter">
          <i className="fab fa-twitter"></i>
        </a>
        <a href="#" aria-label="portfolio">
          <i className="fas fa-globe"></i>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
