import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Skills.css';




// Import skill icons
import { 
  FaJs, FaPython, FaJava, FaReact, FaNodeJs, 
  FaHtml5, FaCss3Alt, FaGithub, FaGitAlt, 
  FaLinux, FaFigma, FaFireAlt, FaServer, FaCode
} from 'react-icons/fa';
import { 
  SiCplusplus, SiExpress, SiMongodb, 
  SiFlutter, SiTensorflow, SiPandas, 
  SiNumpy, SiOpencv, SiFirebase
} from 'react-icons/si';

const skills = [
  {
    category: "Programming Languages",
    items: [
      { name: "JavaScript", icon: <FaJs /> },
      { name: "Python", icon: <FaPython /> },
      { name: "C++", icon: <SiCplusplus /> },
      { name: "Java", icon: <FaJava /> }
    ],
  },
  {
    category: "Web Development",
    items: [
      { name: "React", icon: <FaReact /> },
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> }
    ],
  },
  {
    category: "App Development",
    items: [
      { name: "Flutter", icon: <SiFlutter /> },
      { name: "Firebase", icon: <SiFirebase /> }
    ],
  },
  {
    category: "AI & ML",
    items: [
      { name: "TensorFlow", icon: <SiTensorflow /> },
      { name: "Pandas", icon: <SiPandas /> },
      { name: "NumPy", icon: <SiNumpy /> },
      { name: "OpenCV", icon: <SiOpencv /> }
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "VS Code", icon: <FaCode /> },
      { name: "Figma", icon: <FaFigma /> },
      { name: "Firebase", icon: <SiFirebase /> },
      { name: "Linux", icon: <FaLinux /> }
    ],
  },
];

const SkillCard = ({ category, items }) => {
  return (
    <div className="skill-card">
      <h3 className="skill-category">
        {category}
      </h3>
      <div className="skill-items">
        {items.map((skill) => (
          <div key={skill.name} className="skill-item">
            <span className="skill-icon">{skill.icon}</span>
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  
  const filteredSkills = React.useMemo(() => {
    if (activeTab === 'all') return skills;
    const tabToCategoryMap = {
      'programming': 'programming',
      'web': 'web development',
      'app': 'app development',
      'ai': 'ai & ml',
      'tools': 'tools & platforms'
    };
    const category = tabToCategoryMap[activeTab] || '';
    return skills.filter(skill => 
      skill.category.toLowerCase().includes(category)
    );
  }, [activeTab]);

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ display: 'inline-block' }}
          >
            My <span className="highlight">Skills</span>
          </motion.h2>

        </div>
        
        <div className="skills-tabs" style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          {['all', 'programming', 'web', 'app', 'ai', 'tools'].map((tab) => (
            <motion.button
              key={tab}
              className={`tab-button ${activeTab === tab ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveTab(tab);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '0.6rem 1.5rem',
                borderRadius: '30px',
                background: activeTab === tab 
                  ? 'linear-gradient(90deg, #00f3ff, #00ff88)' 
                  : 'rgba(255, 255, 255, 0.1)',
                color: activeTab === tab ? '#0a192f' : '#fff',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
                border: activeTab === tab ? 'none' : '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </motion.button>
          ))}
        </div>

        <div className="skills-grid">
          <AnimatePresence mode="wait">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <SkillCard 
                  key={skill.category} 
                  {...skill} 
                  index={index}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Background elements */}
      <div className="skills-bg-elements">
        <div className="bg-blur-circle"></div>
        <div className="bg-grid"></div>
      </div>
    </section>
  );
}

export default Skills;
