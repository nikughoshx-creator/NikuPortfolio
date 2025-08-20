import React, { useEffect } from 'react';
import './Hero.css';
import { motion } from 'framer-motion';
import FeaturedGallery from './FeaturedGallery';



function Hero() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://tenor.com/embed.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="hero h-screen">

      {/* 🔥 TENOR Background Embed */}
      <div className="tenor-background-wrapper">
        <div
          className="tenor-gif-embed"
          data-postid="4081143234914914503"
          data-share-method="host"
          data-aspect-ratio="1.33155"
          data-width="100%"
        >
          <a href="https://tenor.com/view/java-programming-gif-4081143234914914503">
            Java Programming GIF
          </a>{' '}
          from{' '}
          <a href="https://tenor.com/search/java-gifs">Java GIFs</a>
        </div>
      </div>

      {/* ✅ Your Profile, Text & Buttons */}
      <div className="container hero-inner">
        <div className="hero-text">
          <motion.h1
            className="hero-title"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Hi, I'm <span className="highlight">Niku Ghosh</span>
          </motion.h1>

          <motion.p
  className="typewriter-pulse"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.8 }}
>
  <b>Full Stack Developer | AI & ML Enthusiast | Public Speaker</b>
</motion.p>


          <div className="hero-buttons">
            <motion.a
              href="#contact"
              className="cta-button"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Let's Connect
            </motion.a>

            <motion.a
              href="https://drive.google.com/file/d/1hIvjwELH1BEiALXWNkKJQm7Bx51U-ffy/view?usp=drivesdk"
              className="cta-button outline"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              Download CV
            </motion.a>
          </div>
        </div>

        <motion.img
          src="/images/profile.jpg"
          alt="Niku Ghosh"
          className="hero-image"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        />
      </div>
      
      {/* Featured Gallery Section */}
      <div className="gallery-section">
        <FeaturedGallery />
      </div>
    </section>
  );
}

export default Hero;
