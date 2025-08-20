import React from 'react';
import './Experience.css';

const experiences = [
  {
    role: "Intern - EduTrust Web Technologies",
    year: "2023",
    description: "Worked on full-stack web development and UI design.",
  },
  {
    role: "Research Intern - Nagaon Municipality",
    year: "2024",
    description: "Built smart waste management solutions using IoT and Firebase And have done FSSM Survry.",
  },
  {
    role: "Medical Intern (As a Field Investigator) - Diphu Medical College",
    year: "2024",
    description: "Conducted Surveys at different part of the state (Assam).",
  },

  {
    role: "Technical Intern - DITEC, Govenment of Assam",
    year: "2025",
    description: "work with government ongoing projects viz. Aaadhar System, E-District Portal etc.",
  },
];

function Experience() {
  return (
    <section className="experience-section">
      <h2 className="experience-title">Experience</h2>
      <div className="experience-row">
        {experiences.map((exp, index) => (
          <div className="experience-card" key={index}>
            <div className="experience-details">
              <h3>{exp.role}</h3>
              <span>{exp.year}</span>
              <p>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
