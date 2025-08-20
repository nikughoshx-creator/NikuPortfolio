import React from 'react';
import './Projects.css';

const projects = [
  {
    name: "Smart Helmet Automation",
    year: "2024",
    description: "A safety system for bikers with crash detection, location tracking, and automation using IoT.",
  },
  {
    name: "DrainBot for Storm Drains",
    year: "2025",
    description: "IoT-based smart drain monitoring and plastic waste collection system for urban sanitation.",
  },
  {
    name: "University Website for Nagaon University",
    year: "2024",
    description: "Responsive and SEO-optimized university website for students and faculty with event handling.",
  },
  {
    name: "QuillStream",
    year: "2024",
    description: "An AI-enhanced content management system designed for writers and editors, featuring role-based dashboards, Markdown support, and AI-powered tagging.",
  },
  {
    name: "Content Management System",
    year: "2024",
    description: "A comprehensive CRM platform that streamlines customer interactions, sales tracking, and business analytics for enterprises of all sizes.",
  },
];

function Projects() {
  return (
    <section className="projects-section">
      <h2 className="projects-title">Projects</h2>
      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.name}</h3>
            <span className="project-year">{project.year}</span>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
