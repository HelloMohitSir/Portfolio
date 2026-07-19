import React from 'react';
import { FaCalendar, FaMapPin } from 'react-icons/fa';

function Experience() {
  const experiences = [
    {
      id: 1,
      company: 'Tech Corp',
      position: 'Senior Full-Stack Developer',
      location: 'Remote',
      period: '2023 - Present',
      description: 'Leading development of enterprise applications using React, Node.js, and cloud technologies. Mentoring junior developers and architecting scalable solutions.',
      achievements: [
        'Led team of 8 developers',
        'Increased performance by 40%',
        'Implemented CI/CD pipeline',
      ],
    },
    {
      id: 2,
      company: 'Digital Agency',
      position: 'React Developer',
      location: 'Kathmandu, Nepal',
      period: '2021 - 2023',
      description: 'Built responsive web applications with React and Next.js. Implemented complex state management and optimized performance for high-traffic sites.',
      achievements: [
        'Developed 15+ client projects',
        'Reduced load time by 60%',
        'Improved SEO rankings',
      ],
    },
    {
      id: 3,
      company: 'Startup Inc',
      position: 'Frontend Developer Intern',
      location: 'Remote',
      period: '2020 - 2021',
      description: 'Developed interactive UI components using React and Tailwind CSS. Collaborated with designers to implement pixel-perfect designs.',
      achievements: [
        'Built reusable component library',
        'Implemented responsive designs',
        'Received intern of the month award',
      ],
    },
  ];

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="section-header">
          <h2>Work Experience</h2>
          <div className="line"></div>
          <p className="subtitle">My professional journey</p>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={exp.id} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>{exp.position}</h3>
                  <span className="company">{exp.company}</span>
                </div>
                <div className="timeline-meta">
                  <span className="meta-item">
                    <FaCalendar /> {exp.period}
                  </span>
                  <span className="meta-item">
                    <FaMapPin /> {exp.location}
                  </span>
                </div>
                <p className="timeline-description">{exp.description}</p>
                <ul className="timeline-achievements">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx}>
                      <span className="achievement-bullet">▸</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
