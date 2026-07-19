import React from 'react';
import { 
  SiReact, SiNextdotjs, SiNodedotjs, SiPython, SiJavascript, 
  SiTypescript, SiTailwindcss, SiSass, SiMongodb, SiPostgresql,
  SiDocker, SiGit, SiFigma, SiTensorflow
} from 'react-icons/si';

function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <SiReact />,
      skills: [
        { name: 'React', level: 95, icon: <SiReact /> },
        { name: 'Next.js', level: 90, icon: <SiNextdotjs /> },
        { name: 'TypeScript', level: 88, icon: <SiTypescript /> },
        { name: 'Tailwind CSS', level: 92, icon: <SiTailwindcss /> },
        { name: 'Sass/SCSS', level: 85, icon: <SiSass /> },
      ]
    },
    {
      title: 'Backend Development',
      icon: <SiNodedotjs />,
      skills: [
        { name: 'Node.js', level: 90, icon: <SiNodedotjs /> },
        { name: 'Python', level: 85, icon: <SiPython /> },
        { name: 'MongoDB', level: 88, icon: <SiMongodb /> },
        { name: 'PostgreSQL', level: 82, icon: <SiPostgresql /> },
      ]
    },
    {
      title: 'DevOps & Tools',
      icon: <SiDocker />,
      skills: [
        { name: 'Docker', level: 80, icon: <SiDocker /> },
        { name: 'AWS', level: 75, icon: <span style={{fontSize: '1.2rem'}}>☁️</span> },
        { name: 'Git', level: 92, icon: <SiGit /> },
        { name: 'Figma', level: 85, icon: <SiFigma /> },
      ]
    },
    {
      title: 'AI & Machine Learning',
      icon: <SiTensorflow />,
      skills: [
        { name: 'TensorFlow', level: 70, icon: <SiTensorflow /> },
        { name: 'Python ML', level: 75, icon: <SiPython /> },
        { name: 'Data Analysis', level: 78, icon: <SiPython /> },
      ]
    }
  ];

  const frontendSkills = [
    { name: 'React', level: 95, icon: <SiReact /> },
    { name: 'Next.js', level: 90, icon: <SiNextdotjs /> },
    { name: 'TypeScript', level: 88, icon: <SiTypescript /> },
    { name: 'JavaScript', level: 92, icon: <SiJavascript /> },
  ];

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-header">
          <h2>My Skills</h2>
          <div className="line"></div>
          <p className="subtitle">Technologies and tools I work with</p>
        </div>

        <div className="skills-categories">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="category-header">
                <span className="icon">{category.icon}</span>
                <h3>{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-icon">{skill.icon}</span>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-bar-fill" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-tech-stack">
          <h3>Tech Stack</h3>
          <div className="tech-icons">
            {frontendSkills.map((skill, index) => (
              <div key={index} className="tech-item">
                <div className="tech-icon">{skill.icon}</div>
                <span className="tech-name">{skill.name}</span>
              </div>
            ))}
            <div className="tech-item">
              <div className="tech-icon"><SiNodedotjs /></div>
              <span className="tech-name">Node.js</span>
            </div>
            <div className="tech-item">
              <div className="tech-icon"><SiMongodb /></div>
              <span className="tech-name">MongoDB</span>
            </div>
            <div className="tech-item">
              <div className="tech-icon"><SiDocker /></div>
              <span className="tech-name">Docker</span>
            </div>
            <div className="tech-item">
              <div className="tech-icon" style={{fontSize: '2rem'}}>☁️</div>
              <span className="tech-name">AWS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
