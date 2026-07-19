import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Typed from 'typed.js';
import Button from '../ui/Button';
import ParticleBackground from './ParticleBackground';

function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    const options = {
      strings: [
        'Full-Stack Developer',
        'UI/UX Designer',
        'React Expert',
        'Problem Solver',
        'AI Enthusiast',
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      loop: true,
    };

    typedRef.current = new Typed('.hero-typed', options);

    return () => typedRef.current.destroy();
  }, []);

  return (
    <section className="hero-section">
      <ParticleBackground />
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Available for freelance work
          </div>
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Mohit Sir</span>
          </h1>
          <h2 className="hero-subtitle">
            <span className="hero-typed"></span>
          </h2>
          <p className="hero-description">
            Crafting beautiful, responsive, and user-centric digital experiences
            with modern web technologies. Passionate about creating solutions
            that make a difference.
          </p>
          <div className="hero-actions">
            <Link to="/projects">
              <Button variant="primary" size="large" icon={<i className="fas fa-rocket"></i>}>
                View My Work
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" size="large" icon={<i className="fas fa-paper-plane"></i>}>
                Let's Connect
              </Button>
            </Link>
            <a href="/resume.pdf" download>
              <Button variant="outline" size="large" icon={<i className="fas fa-download"></i>}>
                Resume
              </Button>
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">5+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">30+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-avatar-wrapper">
            <div className="avatar-ring ring-1"></div>
            <div className="avatar-ring ring-2"></div>
            <div className="avatar-ring ring-3"></div>
            <div className="hero-avatar">
              <i className="fas fa-code"></i>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
}

export default Hero;
