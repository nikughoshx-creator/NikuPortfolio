import React from 'react';
import './Achievements.css';

const achievements = [
  {
    title: "Dr. Banikanta Kakati Award",
    year: "2025",
    description: "Awarded for academic and extracurricular excellence at ASTU.",
  },
  {
    title: "INSPIRE SHE Fellowship",
    year: "2024",
    description: "Selected for national-level research fellowship by DST, Govt. of India.",
  },
  {
    title: "2nd Prize - IIT Guwahati Hackathon",
    year: "2024",
    description: "Won 2nd place for creating a social impact AI project.",
  },
  {
    title: "Campus Ambassador - MyGov",
    year: "2023",
    description: "Represented MyGov as a student ambassador, promoting digital literacy.",
  },
  {
    title: "Winner - State Tech Competition",
    year: "2023",
    description: "Topped coding and IoT category in state-level tech fest.",
  },
];

function Achievements() {
  return (
    <section className="achievements-section">
      <h2 className="achievements-title">Achievements</h2>
      <div className="achievements-container">
        {achievements.map((item, index) => (
          <div className="achievement-card" key={index}>
            <h3>{item.title}</h3>
            <span className="achievement-year">{item.year}</span>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;
