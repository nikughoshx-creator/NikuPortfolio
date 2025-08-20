import React from 'react';
import './About.css';
import SocialPosts from './SocialPosts';

function About() {
  return (
    <section className="about-section">
      <div className="about-card animated-box">
        <h2 className="about-title">About Me</h2>
        <p className="about-text">
          I'm Niku Ghosh, a passionate developer, AI researcher, and public speaker.
          I love solving real-world problems using full-stack development and AI. A dedicated B.Tech Computer Science student from ASTU and B.S. Data Science scholar from IIT
Madras, blending technology with a passion for social impact, rural development, and ancient
knowledge. Experienced as a MyGov Campus Ambassador, NSS Group Leader, and District
Coordinator at Art of Giving, with recognition as a Youth Leader by the Ministry of Youth Affairs and
Sports. Actively exploring the intersection of modern cosmology and Vedic science through research,
conferences, and community initiatives. Committed to contributing to national defence and security
through innovative, tech-driven solutions rooted in cultural wisdom and scientific excellence.
        </p>
      </div>

      <br /><br /><br /><br />

      <SocialPosts />
    </section>
  );
}

export default About;
