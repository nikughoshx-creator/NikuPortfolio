import React, { useState } from 'react';
import './Navbar.css';
import { FaBars, FaTimes } from 'react-icons/fa';


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-logo"> Niku Ghosh Portfolio</div>

      <div className="nav-links">
        <a href="#home" className="nav-button">Home</a>
        <a href="#about" className="nav-button">About</a>

        {/* Toggle button for dropdown */}
        <button className="nav-button more-button" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
          <span>More Info</span>
        </button>

        {/* Dropdown links */}
        {menuOpen && (
          <div className="dropdown">
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#education" onClick={closeMenu}>Education</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#achievements" onClick={closeMenu}>Achievements</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
