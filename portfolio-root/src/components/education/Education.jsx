import React from 'react';
import { FaGraduationCap, FaUniversity, FaAward } from 'react-icons/fa';

function Education() {
  const educations = [
    {
      id: 1,
      degree: 'Bachelor in Computer Science',
      institution: 'Tribhuvan University',
      location: 'Kathmandu, Nepal',
      period: '2018 - 2022',
      description: 'Specialized in Software Engineering, Data Structures, and Algorithms. Graduated with distinction.',
      achievements: [
        'CGPA: 3.8/4.0',
        'Best Project Award',
        'Dean\'s List',
      ],
    },
    {
      id: 2,
      degree: 'Full-Stack Web Development',
      institution: 'Le Wagon Bootcamp',
      location: 'Remote',
      period: '2022',
      description: 'Intensive 9-week coding bootcamp covering React, Node.js, MongoDB, and more.',
      achievements: [
        'Built 5 full-stack applications',
        'Led team of 6 developers',
        'Final project winner',
      ],
    },
  ];

  const certifications = [
    {
      name: 'Meta React Advanced',
      issuer: 'Meta',
      date: '2023',
      icon: <FaAward />,
    },
    {
      name: 'AWS Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2023',
      icon: <FaAward />,
    },
    {
      name: 'Google Analytics',
      issuer: 'Google',
      date: '2022',
      icon: <FaAward />,
    },
  ];

  return (
    <section className="section education-section" id="education">
      <div className="container">
        <div className="section-header">
          <h2>Education</h2>
          <div className="line"></div>
          <p className="subtitle">My academic background and certifications</p>
        </div>

        <div className="education-grid">
          {educations.map(edu => (
            <div key={edu.id} className="education-card">
              <div className="card-icon">
                <FaGraduationCap />
              </div>
              <h3>{edu.degree}</h3>
              <div className="institution">
                <FaUniversity /> {edu.institution}
              </div>
              <div className="education-meta">
                <span className="period">{edu.period}</span>
                <span className="location">{edu.location}</span>
              </div>
              <p className="education-description">{edu.description}</p>
              <ul className="education-achievements">
                {edu.achievements.map((achievement, index) => (
                  <li key={index}>
                    <span className="bullet">•</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="certifications-section">
          <h3>Certifications</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-card">
                <div className="cert-icon">{cert.icon}</div>
                <div className="cert-content">
                  <h4>{cert.name}</h4>
                  <p>{cert.issuer}</p>
                  <span className="cert-date">{cert.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
