import React from 'react';
import { useParams, Link } from 'react-router-dom';
import projects from '../data/projects';

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === parseInt(id));

  if (!project) {
    return (
      <div style={{padding: '2rem', textAlign: 'center'}}>
        <h2>Project not found</h2>
        <Link to="/projects" className="back-btn">← Back to Projects</Link>
      </div>
    );
  }

  return (
    <div className="project-detail">
      <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem'}}>
        <div style={{fontSize: '3rem', color: '#2563eb'}}>
          <i className={`fas ${project.icon}`}></i>
        </div>
        <div>
          <h2>{project.title}</h2>
          <div className="meta">
            <span><i className="fas fa-code"></i> {project.tech}</span>
            <span><i className="fas fa-circle" style={{color: project.statusColor || '#22c55e'}}></i> {project.status}</span>
          </div>
        </div>
      </div>
      
      <div className="description">
        <h4 style={{marginBottom: '0.5rem', color: '#0b1a2e'}}>Project Description</h4>
        <p>{project.fullDescription || project.description}</p>
      </div>

      {project.features && (
        <div style={{margin: '1.5rem 0'}}>
          <h4 style={{marginBottom: '0.5rem', color: '#0b1a2e'}}>Key Features</h4>
          <ul style={{listStyle: 'none', padding: 0}}>
            {project.features.map((feature, index) => (
              <li key={index} style={{padding: '0.3rem 0', color: '#475569'}}>
                <i className="fas fa-check" style={{color: '#2563eb', marginRight: '0.5rem'}}></i>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="links">
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="live">
          <i className="fas fa-external-link-alt"></i> Live Demo
        </a>
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="code">
          <i className="fab fa-github"></i> View Code
        </a>
      </div>

      <Link to="/projects" className="back-btn">← Back to All Projects</Link>
    </div>
  );
}

export default ProjectDetail;
