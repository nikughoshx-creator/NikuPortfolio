import React from 'react';
import './ThemeToggle.css';

function ThemeToggle({ toggleTheme, isDarkMode }) {
  return (
    <div className="theme-toggle" onClick={toggleTheme}>
      {isDarkMode ? '🌙 Night Mode' : '☀️ Day Mode'}
    </div>
  );
}

export default ThemeToggle;
