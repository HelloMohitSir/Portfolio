import React from 'react';
import { FaUser, FaAward, FaCertificate } from 'react-icons/fa';
import Button from '../ui/Button';

function About() {
  const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '50+', label: 'Projects Completed' },
    { number: '30+', label: 'Happy Clients' },
    { number: '15+', label: 'Awards Won' },
  ];

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-header">
          <h2>About Me</h2>
          <div className="line"></div>
          <p className="subtitle">Passionate developer crafting digital experiences</p>
        </div>

        <div className="about-grid">
          <div className="about-image-wrapper">
            <div className="about-image">
              <div className="image-placeholder">
                <FaUser />
              </div>
              <div className="image-experience">
                <span className="number">5+</span>
                <span className="label">Years Experience</span>
              </div>
            </div>
          </div>

          <div className="about-content">
            <h3>Who Am I?</h3>
            <p>
              I'm a Full-Stack Developer with a passion for creating beautiful,
              functional, and user-centric web applications. With expertise in
              React, Node.js, and modern JavaScript, I bring ideas to life through
              clean code and thoughtful design.
            </p>
            <p>
              My journey in web development started 5 years ago, and since then,
              I've worked on diverse projects ranging from e-commerce platforms to
              real-time applications. I believe in continuous learning and staying
              updated with the latest technologies.
            </p>

            <div className="about-info-grid">
              <div className="info-item">
                <span className="label">Name:</span>
                <span className="value">Mohit Sir</span>
              </div>
              <div className="info-item">
                <span className="label">Email:</span>
                <span className="value">mohit@example.com</span>
              </div>
              <div className="info-item">
                <span className="label">Location:</span>
                <span className="value">Nepal</span>
              </div>
              <div className="info-item">
                <span className="label">Availability:</span>
                <span className="value">Freelance & Full-time</span>
              </div>
            </div>

            <div className="about-actions">
              <Button variant="primary" icon={<i className="fas fa-download"></i>}>
                Download CV
              </Button>
              <Button variant="secondary" icon={<i className="fas fa-paper-plane"></i>}>
                Contact Me
              </Button>
            </div>
          </div>
        </div>

        <div className="about-stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <span className="number">{stat.number}</span>
              <span className="label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="about-achievements">
          <div className="achievement">
            <FaAward className="icon" />
            <div className="content">
              <h4>Best Developer Award</h4>
              <p>Tech Excellence Awards 2024</p>
            </div>
          </div>
          <div className="achievement">
            <FaCertificate className="icon" />
            <div className="content">
              <h4>React Certification</h4>
              <p>Meta - React Advanced</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
