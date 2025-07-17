import React, { useState, useEffect } from 'react';

import { ChevronDown, Github, Linkedin, Mail, ExternalLink, Menu, X, Code, Palette, Zap } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const skills = [
    { name: 'React.js', level: 75, color: 'linear-gradient(45deg, #3b82f6, #06b6d4)' },
    { name: 'JavaScript', level: 70, color: 'linear-gradient(45deg, #eab308, #f97316)' },
    { name: '.NET', level: 85, color: 'linear-gradient(45deg, #2563eb, #1e40af)' },
    { name: 'Express.js', level: 30, color: 'linear-gradient(45deg, #f59e0b, #d97706)' },
    { name: 'MongoDB', level: 60, color: 'linear-gradient(45deg, #16a34a, #15803d)' },
    { name: 'Node.js', level: 80, color: 'linear-gradient(45deg, #10b981, #059669)' },
    { name: 'CSS', level: 92, color: 'linear-gradient(45deg, #ec4899, #f43f5e)' },
    { name: 'Python', level: 75, color: 'linear-gradient(45deg, #6366f1, #8b5cf6)' },
    { name: 'AI/ML', level: 85, color: 'linear-gradient(45deg, #0ea5e9, #0284c7)' },
    { name: 'SQL', level: 80, color: 'linear-gradient(45deg, #f59e0b, #d97706)' },
    { name: 'Git', level: 50, color: 'linear-gradient(45deg, #22c55e, #16a34a)' },
    { name: 'UI/UX Design', level: 70, color: 'linear-gradient(45deg, #a855f7, #ec4899)' },
    { name: 'HTML', level: 90, color: 'linear-gradient(45deg, #f97316, #ea580c)' }
    
    
  ];

  const projects = [
    {
      title: 'Gesture Based Projector Control',
      description: 'Hardware and software solution for controlling projectors with hand gestures',
      image: 'C:\\Users\\Niv\\Downloads\\1748772351640.jpg',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Event Management App',
      description: 'Comprehensive platform for managing events, registrations, and ticketing',
      image: 'C:\\Users\\Niv\\Downloads\\1748772351640.jpg',
      tech: ['React', 'Firebase', 'Material-UI', 'WebSocket'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Data Visualization Dashboard',
      description: 'Interactive dashboard for analytics and reporting',
      image: '',
      tech: ['React', 'D3.js', 'REST API', 'Chart.js'],
      github: '#',
      demo: '#'
    }
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <div style={styles.container}>
      {/* Animated background */}
      <div style={styles.background}>
        <div 
          style={{
            ...styles.backgroundOrb1,
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
          }}
        />
        <div 
          style={{
            ...styles.backgroundOrb2,
            transform: `translate(${mousePosition.x * -0.01}px, ${mousePosition.y * -0.01}px)`
          }}
        />
      </div>

      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navContainer}>
          <div style={styles.navContent}>
            <div style={styles.logo}>
              Portfolio
            </div>
            
            {/* Desktop Menu */}
            <div style={styles.desktopMenu}>
              {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  style={{
                    ...styles.navButton,
                    color: activeSection === section ? '#a855f7' : '#ffffff'
                  }}
                  onMouseEnter={(e) => e.target.style.color = '#a855f7'}
                  onMouseLeave={(e) => e.target.style.color = activeSection === section ? '#a855f7' : '#ffffff'}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              style={styles.mobileMenuButton}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div style={styles.mobileMenu}>
            <div style={styles.mobileMenuContent}>
              {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  style={styles.mobileNavButton}
                  onMouseEnter={(e) => e.target.style.color = '#a855f7'}
                  onMouseLeave={(e) => e.target.style.color = '#ffffff'}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" style={styles.heroSection}>
        <div style={styles.heroContent}>
          <div style={styles.heroText}>
            <h1 style={styles.heroTitle}>
              NIV SAPRA
            </h1>
            <p style={styles.heroSubtitle}>
              Full-Stack Developer & UI/UX Designer
            </p>
            <p style={styles.heroDescription}>
              Crafting beautiful, functional, and user-centered digital experiences 
              with modern technologies and creative problem-solving.
            </p>
          </div>
          
          <div style={styles.socialLinks}>
            <a href="https://github.com/Niv097" style={styles.socialLink}>
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/niv-sapra-4991902a9" style={styles.socialLink}>
              <Linkedin size={24} />
            </a>
            <a href="mailto:saparaniv@gmail.com" style={styles.socialLink}>
              <Mail size={24} />
            </a>
          </div>

          <button
            onClick={() => scrollToSection('about')}
            style={styles.scrollButton}
          >
            <ChevronDown size={24} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={styles.aboutSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>About Me</h2>
            <div style={styles.sectionDivider}></div>
          </div>
          
          <div style={styles.aboutContent}>
            <div style={styles.aboutText}>
              <p style={styles.aboutParagraph}>
                I'm a passionate full-stack developer with experience building 
                scalable web applications in many internships. I love turning complex problems into simple, 
                beautiful, and intuitive solutions.
              </p>
              <p style={styles.aboutParagraph}>
                When I'm not coding, you can find me exploring new technologies, 
                contributing to open-source projects, or sharing knowledge with the 
                developer community.
              </p>
              
              <div style={styles.servicesGrid}>
                <div style={styles.serviceCard}>
                  <Code style={styles.serviceIcon} />
                  <h3 style={styles.serviceTitle}>Development</h3>
                  <p style={styles.serviceDescription}>Full-stack solutions</p>
                </div>
                <div style={styles.serviceCard}>
                  <Palette style={{...styles.serviceIcon, color: '#ec4899'}} />
                  <h3 style={styles.serviceTitle}>Design</h3>
                  <p style={styles.serviceDescription}>UI/UX focused</p>
                </div>
                <div style={styles.serviceCard}>
                  <Zap style={{...styles.serviceIcon, color: '#3b82f6'}} />
                  <h3 style={styles.serviceTitle}>Performance</h3>
                  <p style={styles.serviceDescription}>Optimized solutions</p>
                </div>
              </div>
            </div>
            
            <div style={styles.profileImageContainer}>
              <div style={styles.profileImageWrapper}>
                <div style={styles.profileImageGlow}></div>
                <img 
                  src="https://images.unsplash.com/photo-1627399270231-7d36245355a9?q=80&w=320&h=320&fit=crop" 
                  alt="Profile" 
                  style={styles.profileImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={styles.skillsSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Skills</h2>
            <div style={styles.sectionDivider}></div>
          </div>
          
          <div style={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <div key={skill.name} style={styles.skillItem}>
                <div style={styles.skillHeader}>
                  <span style={styles.skillName}>{skill.name}</span>
                  <span style={styles.skillLevel}>{skill.level}%</span>
                </div>
                <div style={styles.skillBarContainer}>
                  <div 
                    style={{
                      ...styles.skillBar,
                      width: `${skill.level}%`,
                      background: skill.color
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={styles.projectsSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Projects</h2>
            <div style={styles.sectionDivider}></div>
          </div>
          
          <div style={styles.projectsGrid}>
            {projects.map((project, index) => (
              <div key={index} style={styles.projectCard}>
                <div style={styles.projectImageContainer}>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    style={styles.projectImage}
                  />
                  <div style={styles.projectImageOverlay}></div>
                </div>
                
                <div style={styles.projectContent}>
                  <h3 style={styles.projectTitle}>{project.title}</h3>
                  <p style={styles.projectDescription}>{project.description}</p>
                  
                  <div style={styles.projectTech}>
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} style={styles.techTag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div style={styles.projectLinks}>
                    <a href={project.github} style={styles.projectLink}>
                      <Github size={18} />
                      <span>Code</span>
                    </a>
                    <a href={project.demo} style={styles.projectLink}>
                      <ExternalLink size={18} />
                      <span>Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={styles.contactSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Get In Touch</h2>
            <div style={styles.sectionDivider}></div>
            <p style={styles.contactDescription}>
              Ready to start your next project? Let's work together to create something amazing.
            </p>
          </div>
          
          <div style={styles.contactForm}>
            <div style={styles.formGrid}>
              <div style={styles.formRow}>
                <input 
                  type="text" 
                  placeholder="Your Name"
                  style={styles.formInput}
                />
              </div>
              <div style={styles.formRow}>
                <input 
                  type="email" 
                  placeholder="Your Email"
                  style={styles.formInput}
                />
              </div>
            </div>
            
            <div style={styles.formRow}>
              <input 
                type="text" 
                placeholder="Subject"
                style={styles.formInput}
              />
            </div>
            
            <div style={styles.formRow}>
              <textarea 
                rows="6"
                placeholder="Your Message"
                style={styles.formTextarea}
              ></textarea>
            </div>
            
            <div style={styles.formSubmit}>
              <button 
                onClick={() => alert('Message sent! (Demo only)')}
                style={styles.submitButton}
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <p style={styles.footerText}>
            © 2025 NIVU. Crafted with ❤️ and passion.
          </p>
        </div>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#111827',
    color: '#ffffff',
    overflowX: 'hidden',
    fontFamily: 'Arial, sans-serif'
  },
  background: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
    zIndex: 0
  },
  backgroundOrb1: {
    position: 'absolute',
    width: '384px',
    height: '384px',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
    borderRadius: '50%',
    filter: 'blur(60px)',
    animation: 'pulse 4s ease-in-out infinite'
  },
  backgroundOrb2: {
    position: 'absolute',
    top: '50%',
    right: '0',
    width: '320px',
    height: '320px',
    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%)',
    borderRadius: '50%',
    filter: 'blur(60px)',
    animation: 'pulse 4s ease-in-out infinite'
  },
  nav: {
    position: 'fixed',
    top: 0,
    width: '100%',
    backgroundColor: 'rgba(17, 24, 39, 0.8)',
    backdropFilter: 'blur(20px)',
    zIndex: 50,
    borderBottom: '1px solid #374151'
  },
  navContainer: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 16px'
  },
  navContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 0'
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    background: 'linear-gradient(45deg, #a855f7, #ec4899)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  desktopMenu: {
    display: 'flex',
    gap: '32px',
    '@media (max-width: 768px)': {
      display: 'none'
    }
  },
  navButton: {
    background: 'none',
    border: 'none',
    color: '#ffffff',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'color 0.3s ease',
    textTransform: 'capitalize'
  },
  mobileMenuButton: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#ffffff',
    cursor: 'pointer',
    '@media (max-width: 768px)': {
      display: 'block'
    }
  },
  mobileMenu: {
    backgroundColor: 'rgba(31, 41, 55, 0.95)',
    backdropFilter: 'blur(20px)'
  },
  mobileMenuContent: {
    padding: '8px 16px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  mobileNavButton: {
    background: 'none',
    border: 'none',
    color: '#ffffff',
    fontSize: '16px',
    cursor: 'pointer',
    padding: '8px 12px',
    textAlign: 'left',
    textTransform: 'capitalize',
    transition: 'color 0.3s ease'
  },
  heroSection: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 1
  },
  heroContent: {
    textAlign: 'center',
    maxWidth: '1024px',
    margin: '0 auto',
    padding: '0 16px'
  },
  heroText: {
    marginBottom: '32px',
    animation: 'fadeIn 1s ease-in-out'
  },
  heroTitle: {
    fontSize: '72px',
    fontWeight: 'bold',
    marginBottom: '24px',
    background: 'linear-gradient(45deg, #a855f7, #ec4899, #3b82f6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    '@media (max-width: 768px)': {
      fontSize: '48px'
    }
  },
  heroSubtitle: {
    fontSize: '24px',
    color: '#d1d5db',
    marginBottom: '32px',
    '@media (max-width: 768px)': {
      fontSize: '20px'
    }
  },
  heroDescription: {
    fontSize: '18px',
    color: '#9ca3af',
    maxWidth: '512px',
    margin: '0 auto 48px',
    lineHeight: '1.6'
  },
  socialLinks: {
    display: 'flex',
    justifyContent: 'center',
    gap: '24px',
    marginBottom: '48px'
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    backgroundColor: '#1f2937',
    borderRadius: '50%',
    color: '#ffffff',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  },
  scrollButton: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    border: '2px solid #a855f7',
    color: '#a855f7',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    animation: 'bounce 2s infinite'
  },
  aboutSection: {
    padding: '80px 0',
    backgroundColor: 'rgba(31, 41, 55, 0.5)',
    position: 'relative',
    zIndex: 1
  },
  sectionContainer: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 16px'
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '64px'
  },
  sectionTitle: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '24px',
    background: 'linear-gradient(45deg, #a855f7, #ec4899)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    '@media (max-width: 768px)': {
      fontSize: '36px'
    }
  },
  sectionDivider: {
    width: '96px',
    height: '4px',
    background: 'linear-gradient(45deg, #a855f7, #ec4899)',
    margin: '0 auto',
    borderRadius: '2px'
  },
  aboutContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '48px',
    alignItems: 'center',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: '32px'
    }
  },
  aboutText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  aboutParagraph: {
    fontSize: '18px',
    color: '#d1d5db',
    lineHeight: '1.6'
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
    marginTop: '32px',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr'
    }
  },
  serviceCard: {
    textAlign: 'center',
    padding: '24px',
    backgroundColor: '#1f2937',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  },
  serviceIcon: {
    width: '32px',
    height: '32px',
    color: '#a855f7',
    margin: '0 auto 12px'
  },
  serviceTitle: {
    fontWeight: '600',
    marginBottom: '8px',
    fontSize: '16px'
  },
  serviceDescription: {
    fontSize: '14px',
    color: '#9ca3af'
  },
  profileImageContainer: {
    position: 'relative',
    display: 'flex',
    justifyContent: 'center'
  },
  profileImageWrapper: {
    width: '320px',
    height: '320px',
    position: 'relative'
  },
  profileImageGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(45deg, #a855f7, #ec4899)',
    borderRadius: '50%',
    filter: 'blur(20px)',
    opacity: 0.75
  },
  profileImage: {
    position: 'relative',
    zIndex: 10,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%',
    border: '4px solid #1f2937'
  },
  skillsSection: {
    padding: '80px 0',
    position: 'relative',
    zIndex: 1
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '32px',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr'
    }
  },
  skillItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  skillHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  skillName: {
    fontSize: '18px',
    fontWeight: '600'
  },
  skillLevel: {
    fontSize: '14px',
    color: '#9ca3af'
  },
  skillBarContainer: {
    width: '100%',
    height: '12px',
    backgroundColor: '#374151',
    borderRadius: '6px',
    overflow: 'hidden'
  },
  skillBar: {
    height: '100%',
    borderRadius: '6px',
    transition: 'width 1s ease-out'
  },
  projectsSection: {
    padding: '80px 0',
    backgroundColor: 'rgba(31, 41, 55, 0.5)',
    position: 'relative',
    zIndex: 1
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '32px'
  },
  projectCard: {
    backgroundColor: '#1f2937',
    borderRadius: '8px',
    overflow: 'hidden',
    transition: 'transform 0.3s ease',
    cursor: 'pointer'
  },
  projectImageContainer: {
    position: 'relative',
    overflow: 'hidden'
  },
  projectImage: {
    width: '100%',
    height: '192px',
    objectFit: 'cover',
    transition: 'transform 0.3s ease'
  },
  projectImageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)'
  },
  projectContent: {
    padding: '24px'
  },
  projectTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '12px',
    transition: 'color 0.3s ease'
  },
  projectDescription: {
    color: '#9ca3af',
    marginBottom: '16px',
    lineHeight: '1.5'
  },
  projectTech: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '16px'
  },
  techTag: {
    padding: '4px 12px',
    backgroundColor: 'rgba(168, 85, 247, 0.2)',
    color: '#d8b4fe',
    borderRadius: '20px',
    fontSize: '12px'
  },
  projectLinks: {
    display: 'flex',
    gap: '16px'
  },
  projectLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#9ca3af',
    textDecoration: 'none',
    transition: 'color 0.3s ease'
  },
  contactSection: {
    padding: '80px 0',
    position: 'relative',
    zIndex: 1
  },
  contactDescription: {
    fontSize: '20px',
    color: '#d1d5db',
    marginTop: '24px',
    maxWidth: '512px',
    margin: '24px auto 0'
  },
  contactForm: {
    maxWidth: '512px',
    margin: '0 auto'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
    marginBottom: '24px',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr'
    }
  },
  formRow: {
    marginBottom: '24px'
  },
  formInput: {
    width: '100%',
    padding: '12px 16px',
    backgroundColor: '#1f2937',
    border: '1px solid #374151',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    boxSizing: 'border-box'
  },
  formTextarea: {
    width: '100%',
    padding: '12px 16px',
    backgroundColor: '#1f2937',
    border: '1px solid #374151',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    resize: 'none',
    boxSizing: 'border-box'
  },
  formSubmit: {
    textAlign: 'center'
  },
  submitButton: {
    padding: '16px 32px',
    background: 'linear-gradient(45deg, #a855f7, #ec4899)',
    border: 'none',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  footer: {
    backgroundColor: '#111827',
    borderTop: '1px solid #374151',
    padding: '32px 0',
    position: 'relative',
    zIndex: 1
  },
  footerContent: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 16px'
  },
  footerText: {
    textAlign: 'center',
    color: '#9ca3af'
  }
};

// Add CSS animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-10px); }
    60% { transform: translateY(-5px); }
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 0.8; }
  }
  
  .project-card:hover {
    transform: scale(1.05);
  }
  
  .project-card:hover .project-image {
    transform: scale(1.1);
  }
  
  .project-card:hover .project-title {
    color: #a855f7;
  }
  
  .service-card:hover {
    background-color: #374151;
  }
  
  .social-link:hover {
    transform: scale(1.1);
    background-color: #a855f7;
  }
  
  .scroll-button:hover {
    background-color: #a855f7;
    color: #ffffff;
  }
  
  .submit-button:hover {
    background: linear-gradient(45deg, #9333ea, #db2777);
    transform: scale(1.05);
  }
  
  .form-input:focus, .form-textarea:focus {
    border-color: #a855f7;
  }
  
  .project-link:hover {
    color: #ffffff;
  }
  
  @media (max-width: 768px) {
    .desktop-menu {
      display: none;
    }
    
    .mobile-menu-button {
      display: block;
    }
    
    .hero-title {
      font-size: 48px;
    }
    
    .hero-subtitle {
      font-size: 20px;
    }
    
    .section-title {
      font-size: 36px;
    }
    
    .about-content {
      grid-template-columns: 1fr;
    }
    
    .services-grid {
      grid-template-columns: 1fr;
    }
    
    .skills-grid {
      grid-template-columns: 1fr;
    }
    
    .form-grid {
      grid-template-columns: 1fr;
    }
  }
`;

document.head.appendChild(styleSheet);

export default Portfolio;