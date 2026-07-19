import React from 'react';
import { Link } from 'react-router-dom';
import projects from '../data/projects';

function ProjectsPage() {
  return (
    <div>
      <h2 style={{fontSize: '2rem', marginBottom: '0.5rem', color: '#0b1a2e'}}>
        <i className="fas fa-project-diagram"></i> All Projects
      </h2>
      <p style={{color: '#475569', marginBottom: '2rem'}}>
        {projects.length} projects in my portfolio
      </p>
      <div className="projects-grid">
        {projects.map(project => (
          <Link to={`/project/${project.id}`} key={project.id} className="project-card">
            <div className="card-icon">
              <i className={`fas ${project.icon}`}></i>
            </div>
            <h3>{project.title}</h3>
            <span className="tech-stack">
              <i className="fas fa-code"></i> {project.tech}
            </span>
            <p>{project.description}</p>
            <div className="card-footer">
              <span className="status-tag">
                <i className="fas fa-circle" style={{color: project.statusColor || '#22c55e', fontSize: '0.5rem'}}></i>
                {project.status || 'Active'}
              </span>
              <span className="btn">
                View Project <i className="fas fa-arrow-right"></i>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default ProjectsPage;
