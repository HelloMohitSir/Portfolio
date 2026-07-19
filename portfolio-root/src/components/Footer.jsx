import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  const openSocial = (platform) => {
    const urls = {
      github: 'https://github.com/HelloMohitSir',
      linkedin: 'https://linkedin.com/in/your-profile',
      twitter: 'https://twitter.com/your-profile',
      portfolio: 'https://HelloMohitSir.github.io/Portfolio'
    };
    window.open(urls[platform], '_blank');
  };
  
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
        <button onClick={() => openSocial('github')} style={{background: 'none', border: 'none', cursor: 'pointer', color: '#334155', fontSize: '1.2rem'}} aria-label="github">
          <i className="fab fa-github"></i>
        </button>
        <button onClick={() => openSocial('linkedin')} style={{background: 'none', border: 'none', cursor: 'pointer', color: '#334155', fontSize: '1.2rem'}} aria-label="linkedin">
          <i className="fab fa-linkedin-in"></i>
        </button>
        <button onClick={() => openSocial('twitter')} style={{background: 'none', border: 'none', cursor: 'pointer', color: '#334155', fontSize: '1.2rem'}} aria-label="twitter">
          <i className="fab fa-twitter"></i>
        </button>
        <button onClick={() => openSocial('portfolio')} style={{background: 'none', border: 'none', cursor: 'pointer', color: '#334155', fontSize: '1.2rem'}} aria-label="portfolio">
          <i className="fas fa-globe"></i>
        </button>
      </div>
    </footer>
  );
}

export default Footer;
