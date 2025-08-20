import React from 'react';
import './Education.css';

const education = [
  {
    degree: "B.Tech in CSE (AI & ML)",
    institution: "ASTU (Assam Science and Technology University)",
    year: "2028 (Expected, Ongoing)",
    logo: "/images/astu-logo.png", // ✅ This path assumes logo is in public/images/
  },
  {
    degree: "BS in Data Science",
    institution: "IIT Madras (Indian Institute of Technology, Madras",
    year: "2025 (Expected,Ongoing)",
    logo: "/images/iitmadras-logo.png",
  },
  {
    degree: "BSc in Physics",
    institution: "Nagaon University",
    year: "2024 (1 year Certification)",
    logo: "/images/nc-logo.png",
  },
];

function Education() {
  return (
    <section className="education-section">
      <h2 className="education-title">Education</h2>
      <div className="education-row">
        {education.map((edu, index) => (
          <div className="education-card" key={index}>
            <img src={edu.logo} alt={`${edu.institution} logo`} className="education-logo" />
            <div className="education-details">
              <h3>{edu.degree}</h3>
              <span>{edu.year}</span>
              <p>{edu.institution}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
