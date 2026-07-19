import React from 'react';
import { FaCode, FaPaintBrush, FaMobileAlt, FaServer, FaCloud, FaBrain } from 'react-icons/fa';

function Services() {
  const services = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies like React, Next.js, and Node.js.',
      features: ['React/Next.js', 'Node.js', 'API Development', 'Database Design'],
    },
    {
      icon: <FaPaintBrush />,
      title: 'UI/UX Design',
      description: 'Beautiful, user-centric designs that create memorable digital experiences.',
      features: ['Wireframing', 'Prototyping', 'User Testing', 'Design Systems'],
    },
    {
      icon: <FaMobileAlt />,
      title: 'Mobile Development',
      description: 'Cross-platform mobile apps using React Native and Flutter.',
      features: ['React Native', 'Flutter', 'iOS/Android', 'App Store Deployment'],
    },
    {
      icon: <FaServer />,
      title: 'Backend Development',
      description: 'Scalable backend solutions with REST APIs and microservices.',
      features: ['Node.js', 'Python', 'MongoDB', 'PostgreSQL'],
    },
    {
      icon: <FaCloud />,
      title: 'Cloud Services',
      description: 'Cloud infrastructure and deployment strategies for scalability.',
      features: ['AWS', 'Docker', 'CI/CD', 'Kubernetes'],
    },
    {
      icon: <FaBrain />,
      title: 'AI Integration',
      description: 'Intelligent applications with AI and machine learning capabilities.',
      features: ['TensorFlow', 'OpenAI', 'Data Analysis', 'Predictive Models'],
    },
  ];

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-header">
          <h2>My Services</h2>
          <div className="line"></div>
          <p className="subtitle">What I can do for you</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="check">✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <div className="cta-content">
            <h3>Ready to start your project?</h3>
            <p>Let's work together to bring your vision to life</p>
            <a href="/contact" className="cta-btn">
              <i className="fas fa-paper-plane"></i> Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
