import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

function Projects() {
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState('grid');

  const categories = ['all', 'react', 'fullstack', 'ai', 'design', 'mobile'];

  const projects = [
    {
      id: 1,
      title: 'WeatherViz Dashboard',
      description: 'Real-time weather dashboard with interactive maps and 7-day forecast',
      category: 'react',
      tech: ['React', 'Chart.js', 'API'],
      image: '🌤️',
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'TaskFlow Manager',
      description: 'Kanban-style task management with drag-and-drop',
      category: 'fullstack',
      tech: ['React', 'Node.js', 'MongoDB'],
      image: '📋',
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 3,
      title: 'EcoTrack Carbon',
      description: 'Carbon footprint tracker with visual analytics',
      category: 'ai',
      tech: ['Python', 'D3.js', 'React'],
      image: '🌱',
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 4,
      title: 'FoodFinder App',
      description: 'Restaurant discovery platform with Google Maps',
      category: 'mobile',
      tech: ['React Native', 'Google Maps API'],
      image: '🍽️',
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 5,
      title: 'FinDash Finance',
      description: 'Personal finance dashboard with interactive charts',
      category: 'fullstack',
      tech: ['React', 'Recharts', 'Node.js'],
      image: '💰',
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 6,
      title: 'Portfolio Pro',
      description: 'Ultra-premium portfolio template with animations',
      category: 'design',
      tech: ['React', 'Framer Motion', 'Three.js'],
      image: '🎨',
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-header">
          <h2>My Projects</h2>
          <div className="line"></div>
          <p className="subtitle">A selection of my recent work</p>
        </div>

        <div className="projects-controls">
          <div className="projects-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
          <div className="projects-views">
            <button 
              className={`view-btn ${view === 'grid' ? 'active' : ''}`}
              onClick={() => setView('grid')}
            >
              <i className="fas fa-th"></i>
            </button>
            <button 
              className={`view-btn ${view === 'list' ? 'active' : ''}`}
              onClick={() => setView('list')}
            >
              <i className="fas fa-list"></i>
            </button>
          </div>
        </div>

        <div className={`projects-grid ${view}`}>
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <span className="project-emoji">{project.image}</span>
                {project.featured && (
                  <Badge variant="primary" className="featured-badge">
                    Featured
                  </Badge>
                )}
                <div className="project-overlay">
                  <Link to={`/project/${project.id}`} className="overlay-link">
                    <i className="fas fa-eye"></i> View Project
                  </Link>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-actions">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                    <FaGithub /> Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <Link to="/projects">
            <Button variant="primary" size="large" icon={<i className="fas fa-arrow-right"></i>}>
              View All Projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Projects;
