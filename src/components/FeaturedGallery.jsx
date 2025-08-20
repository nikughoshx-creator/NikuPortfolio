import React, { useState, useEffect, useRef } from 'react';
import Slider from 'react-slick';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { FaArrowRight, FaArrowLeft, FaGithub, FaExternalLinkAlt, FaCode, FaPlay, FaBook, FaNewspaper } from 'react-icons/fa';
import './FeaturedGallery.css';

// Array of neon colors for dynamic effect
const neonColors = [
  '#00f3ff', // Cyan
  '#ff00e6', // Pink
  '#fffc00', // Yellow
  '#00ff88', // Green
  '#ff6bff', // Purple
];

// Custom arrow components - defined outside the main component
const SampleNextArrow = React.forwardRef((props, ref) => {
  const { className, style, onClick } = props;
  return (
    <div
      ref={ref}
      className={className}
      style={{ 
        ...style, 
        right: '10px',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        background: 'rgba(20, 20, 20, 0.9)',
        backdropFilter: 'blur(10px)',
        border: '1px solid',
        zIndex: 10,
        transition: 'all 0.3s ease',
        opacity: 0.9,
      }}
      onClick={onClick}
    >
      <FaArrowRight style={{ fontSize: '1rem' }} />
    </div>
  );
});

const SamplePrevArrow = React.forwardRef((props, ref) => {
  const { className, style, onClick } = props;
  return (
    <div
      ref={ref}
      className={className}
      style={{ 
        ...style, 
        left: '10px',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        background: 'rgba(20, 20, 20, 0.9)',
        backdropFilter: 'blur(10px)',
        border: '1px solid',
        zIndex: 10,
        transition: 'all 0.3s ease',
        opacity: 0.9,
      }}
      onClick={onClick}
    >
      <FaArrowLeft style={{ fontSize: '1rem' }} />
    </div>
  );
});

const FeaturedGallery = () => {
  const [currentNeonColor, setCurrentNeonColor] = useState(neonColors[0]);
  const [isHovered, setIsHovered] = useState(false);
  const controls = useAnimation();
  const sliderRef = useRef(null);
  
  // Rotate through neon colors with smooth transitions
  useEffect(() => {
    const rotateColors = async () => {
      while (true) {
        for (let i = 0; i < neonColors.length; i++) {
          const nextColor = neonColors[(neonColors.indexOf(currentNeonColor) + 1) % neonColors.length];
          await new Promise(resolve => {
            setCurrentNeonColor(nextColor);
            setTimeout(resolve, 3000);
          });
        }
      }
    };
    
    rotateColors();
    
    return () => clearTimeout();
  }, [currentNeonColor]);
  
  // Handle mouse move for parallax effect
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    
    controls.start({
      x: x * 20,
      y: y * 20,
      rotateY: x * 5,
      rotateX: -y * 5,
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    });
  };
  
  const handleMouseEnter = () => {
    setIsHovered(true);
    controls.start({
      scale: 1.02,
      transition: { type: 'spring', stiffness: 300, damping: 20 }
    });
  };
  
  const handleMouseLeave = () => {
    setIsHovered(false);
    controls.start({
      x: 0,
      y: 0,
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 300, damping: 20 }
    });
  };

  const featuredPosts = [
    {
      id: 1,
      title: 'Patent',
      
      description: 'Smart Drainage System An IoT-based solution for real-time detection and removal of plastic waste in storm drains. The system combines ultrasonic sensors, IR sensors, and a microcontroller to collect data on water levels and plastic detection.',
      image: '/images/patent.png',
      color: '#00f3ff',
      
      
      
    },
    {
      id: 2,
      title: 'Customer Relations Management System',
     
      description: 'A comprehensive CRM platform that streamlines customer interactions, sales tracking, and business analytics for enterprises of all sizes.',
      longDescription: 'Customer Relation Management System (CRMS) using cutting-edge artificial intelligence and machine learning solutions. From computer vision to natural language processing, we bring AI to your applications to enhance customer experiences and drive business growth.',
      image: '/images/ai-ml.png',
      color: '#ff00e6',
      
    },
    {
      id: 3,
      title: 'National Speaker',
      
      description: 'Invited as a National Speaker at the prestigious National Youth Festival 2025, representing the vision of Viksit Bharat Young Leaders Dialogue.',
      longDescription: 'National Speaker at National Youth Festival 2025 in view of Viksit Bharat Young Leaders Dialogue. Shared insights on technology, innovation, and youth leadership in the digital age.',
      image: '/images/nyf.jpg',
      color: '#00ff88',
     
    },
    {
      id: 4,
      title: 'QuillStream',
      
      description: 'An AI-enhanced content management system designed for writers and editors, featuring role-based dashboards, Markdown support, and AI-powered tagging.',
      longDescription: 'QuillStream is a modern, AI-enhanced content creation and management platform designed for writers, editors, and administrators. Built with a scalable, full-stack architecture, it combines role-based dashboards, a powerful Markdown editor, AI-powered tagging, and a centralized image library to streamline the entire content lifecycle.',
      image: '/images/quill.png',
      color: '#ff6bff',
     
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 7000,
    pauseOnHover: true,
    swipe: true,
    swipeToSlide: true,
    touchThreshold: 10,
    touchMove: true,
    draggable: true,
    cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)',
    beforeChange: (current, next) => setCurrentSlide(next),
    nextArrow: <SampleNextArrow onClick={() => sliderRef.current && sliderRef.current.slickNext()} />,
    prevArrow: <SamplePrevArrow onClick={() => sliderRef.current && sliderRef.current.slickPrev()} />,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          arrows: true,
          nextArrow: <SampleNextArrow onClick={() => sliderRef.current?.slickNext()} />,
          prevArrow: <SamplePrevArrow onClick={() => sliderRef.current?.slickPrev()} />
        }
      },
      {
        breakpoint: 768,
        settings: {
          arrows: true,
          nextArrow: <SampleNextArrow onClick={() => sliderRef.current?.slickNext()} />,
          prevArrow: <SamplePrevArrow onClick={() => sliderRef.current?.slickPrev()} />,
          dots: true
        }
      }
    ]
  };
  
  // Animation variants for the book effect
  const slideVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.2, 0.8, 0.2, 1],
        staggerChildren: 0.1
      }
    },
    exit: { opacity: 0, y: -50 }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.2, 0.8, 0.2, 1]
      }
    }
  };
  
  // Get icon component based on link type
  const getLinkIcon = (type) => {
    switch(type) {
      case 'github':
        return <FaGithub />;
      case 'demo':
        return <FaExternalLinkAlt />;
      case 'video':
        return <FaPlay />;
      case 'article':
        return <FaNewspaper />;
      case 'docs':
        return <FaBook />;
      default:
        return <FaExternalLinkAlt />;
    }
  };

  return (
    <section 
      className="featured-gallery" 
      style={{ '--neon-color': featuredPosts[currentSlide].color }}
      id="featured"
    >
      <div className="gallery-bg">
        <div className="bg-grid"></div>
        <div 
          className="bg-blur"
          style={{
            top: '30%',
            left: '70%',
            background: `radial-gradient(circle, ${featuredPosts[currentSlide].color}20 0%, transparent 70%)`,
          }}
        ></div>
      </div>
      
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={slideVariants}
        >
          <motion.span 
            className="section-subtitle"
            variants={itemVariants}
          >
            
          </motion.span>
          <motion.h2 
            className="section-title"
            variants={itemVariants}
          >
            Featured <span className="highlight">Work</span>
          </motion.h2>
          <motion.div 
            className="section-divider"
            variants={itemVariants}
          ></motion.div>
        </motion.div>
        
        <Slider 
          {...settings} 
          ref={sliderRef}
          className="carousel-slide"
        >
          {featuredPosts.map((post, index) => (
            <AnimatePresence key={post.id} mode="wait">
              <motion.div 
                className="book-layout"
                style={{ '--neon-color': post.color }}
              >
                <div className="book-image-side">
                  <motion.div 
                    className="image-container"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ 
                      opacity: 1, 
                      x: 0,
                      boxShadow: `0 0 30px ${post.color}40`
                    }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  >
                    <div className="project-badge">
                      {post.subtitle && <span className="project-type">{post.subtitle}</span>}
                      {post.tags && post.tags.length > 0 && (
                        <div className="project-tags">
                          {post.tags.map((tag, i) => (
                            <span key={i} className="project-tag">{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="book-image" 
                      loading="lazy"
                    />
                    {post.links && post.links.length > 0 && (
                      <div className="image-overlay">
                        <div className="project-links">
                          {post.links.map((link, i) => (
                            <a 
                              key={i} 
                              href={link.url} 
                              className="project-link"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={link.type}
                            >
                              {getLinkIcon(link.type)}
                              <span className="link-tooltip">
                                {link.type.charAt(0).toUpperCase() + link.type.slice(1)}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="image-reflection"></div>
                  </motion.div>
                </div>
                
                <div className="book-info-side">
                  <motion.div
                    className="info-content"
                    initial="hidden"
                    animate="visible"
                    variants={slideVariants}
                  >
                    <motion.div variants={itemVariants}>
                      <motion.span 
                        className="project-category"
                        style={{ color: post.color }}
                      >
                        {post.subtitle}
                      </motion.span>
                      <motion.h3 
                        className="project-title"
                        variants={itemVariants}
                      >
                        {post.title}
                      </motion.h3>
                      <motion.div 
                        className="project-divider"
                        variants={itemVariants}
                      ></motion.div>
                    </motion.div>
                    
                    <motion.p 
                      className="info-description"
                      variants={itemVariants}
                    >
                      {post.description}
                    </motion.p>
                    
                    <motion.div 
                      className="project-meta"
                      variants={itemVariants}
                    >
                      {post.tags && post.tags.length > 0 && (
                        <div className="project-tags">
                          {post.tags.map((tag, i) => (
                            <span 
                              key={i} 
                              className="project-tag"
                              style={{ 
                                background: `${post.color}20`,
                                color: post.color,
                                border: `1px solid ${post.color}40`
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                    
                    <motion.div 
                      className="project-actions"
                      variants={itemVariants}
                    >
                      <motion.a
                        href="#"
                        className="explore-button"
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: `0 5px 20px ${post.color}80`
                        }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                          background: `linear-gradient(90deg, ${post.color}, ${post.color}80)`,
                          boxShadow: `0 4px 15px ${post.color}40`
                        }}
                      >
                        View Case Study <FaArrowRight className="button-icon" />
                      </motion.a>
                      
                      {post.links && post.links.length > 0 && (
                        <div className="project-links-small">
                          {post.links.map((link, i) => (
                            <a 
                              key={i} 
                              href={link.url} 
                              className="project-link-small"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={link.type}
                              style={{ color: post.color }}
                            >
                              {getLinkIcon(link.type)}
                            </a>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </motion.div>
                </div>
                {/* Animated corner accents */}
                <div className="corner corner-tl"></div>
                <div className="corner corner-tr"></div>
                <div className="corner corner-bl"></div>
                <div className="corner corner-br"></div>
              </motion.div>
            </AnimatePresence>
          ))}
        </Slider>
      </div>
      {/* Floating particles/glow effects */}
      <div className="neon-particles">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i} 
            className="particle" 
            style={{
              '--size': `${Math.random() * 6 + 2}px`,
              '--delay': `${Math.random() * 2}s`,
              '--duration': `${Math.random() * 3 + 2}s`,
              '--color': neonColors[Math.floor(Math.random() * neonColors.length)],
              '--top': `${Math.random() * 100}%`,
              '--left': `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedGallery;
