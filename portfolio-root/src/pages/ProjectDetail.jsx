import React from 'react';
import { useParams, Link } from 'react-router-dom';
import projects from '../data/projects';

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === parseInt(id));

  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <h2>Project not found</h2>
          <Link to="/projects">Back to Projects</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h2>{project.title}</h2>
        <p>{project.fullDescription || project.description}</p>
        <div className="project-tech">
          {project.tech && project.tech.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
        <Link to="/projects">← Back to Projects</Link>
      </div>
    </section>
  );
}

export default ProjectDetail;
