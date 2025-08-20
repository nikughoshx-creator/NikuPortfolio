import React from 'react';
import './Footer.css';
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">Niku Ghosh</div>

      <div className="footer-icons">
        <a href="mailto:nikughosh323b@astu.ac.in" target="_blank" rel="noopener noreferrer" title="Email Me">
          <FaEnvelope />
        </a>
        <a href="tel:+918486601969" target="_blank" rel="noopener noreferrer" title="Call Me">
          <FaPhone />
        </a>
        <a href="https://github.com/NikuGhosh" target="_blank" rel="noopener noreferrer" title="GitHub">
          <FaGithub />
        </a>
        <a href="https://www.linkedin.com/in/niku-ghosh-a7b481242/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
          <FaLinkedin />
        </a>
        <a href="https://wa.me/918486601969?text=Hi%20Niku!%20Let's%20connect." target="_blank" rel="noopener noreferrer" title="WhatsApp">
          <FaWhatsapp />
        </a>
      </div>

      <p className="footer-quote">
        "Code is not just written, it's crafted — one pixel, one logic at a time."
      </p>

      <p className="footer-text">
        © {new Date().getFullYear()} Niku Ghosh. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
