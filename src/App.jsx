import React, { useEffect, useState, useRef } from 'react';
import { 
  Menu, Code, Database, Layout, Server, Terminal, Cpu, Box, Cloud, 
  HardDrive, Zap, Layers, Share2, ExternalLink, Award, Mail, MapPin, 
  Github, Linkedin, Twitter, Send 
} from 'lucide-react';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const elementsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    elementsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !elementsRef.current.includes(el)) {
      elementsRef.current.push(el);
    }
  };

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Bar */}
      <header className={`top-bar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <div className="logo">
            <span className="logo-text">Dev<span className="neon-text">Portfolio</span></span>
          </div>
          <nav className="desktop-nav">
            <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="nav-link">Home</a>
            <a href="#skills" onClick={(e) => handleNavClick(e, '#skills')} className="nav-link">Skills</a>
            <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="nav-link">Projects</a>
            <a href="#certifications" onClick={(e) => handleNavClick(e, '#certifications')} className="nav-link">Certifications</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="nav-btn">Get in Touch</a>
          </nav>
          <button className="mobile-menu-btn" aria-label="Menu">
            <Menu size={24} />
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="hero" className="hero-section">
          <div className="container hero-container">
            <div className="hero-content">
              <div className="badge">Available for Work</div>
              <h1 className="hero-title">Architecting <br/><span className="neon-text">Digital Excellence</span></h1>
              <h2 className="hero-subtitle">Senior Full-Stack Engineer</h2>
              <p className="hero-bio">
                High-performance full-stack web architectures, immersive 3D experiences, and modern digital ecosystems. Building solutions that are not just beautiful, but are architecturally sound and scalable.
              </p>
              <div className="hero-actions">
                <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="btn btn-primary">View Projects</a>
                <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="btn btn-secondary">Contact Me</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="portrait-container">
                <div className="portrait-glow"></div>
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Developer Portrait" className="portrait-img" />
                <div className="floating-badge badge-1">
                  <Code size={24} />
                </div>
                <div className="floating-badge badge-2">
                  <Database size={24} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Area */}
        <section className="stats-section">
          <div className="container">
            <div className="stats-grid">
              <div ref={addToRefs} className="stat-card reveal">
                <h3 className="stat-number">10+</h3>
                <p className="stat-label">Years Experience</p>
              </div>
              <div ref={addToRefs} className="stat-card reveal">
                <h3 className="stat-number">50+</h3>
                <p className="stat-label">Projects Completed</p>
              </div>
              <div ref={addToRefs} className="stat-card reveal">
                <h3 className="stat-number">30+</h3>
                <p className="stat-label">Happy Clients</p>
              </div>
              <div ref={addToRefs} className="stat-card reveal">
                <h3 className="stat-number">5M+</h3>
                <p className="stat-label">Lines of Code</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Grid Section */}
        <section id="skills" className="skills-section section-padding">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Technical <span className="neon-text">Arsenal</span></h2>
              <p className="section-desc">Modern technologies for building scalable architectures.</p>
            </div>
            <div className="skills-grid">
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Layout size={32} /></div>
                <h3 className="skill-name">React.js</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Server size={32} /></div>
                <h3 className="skill-name">Node.js</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Terminal size={32} /></div>
                <h3 className="skill-name">Python</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Cpu size={32} /></div>
                <h3 className="skill-name">Go</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Code size={32} /></div>
                <h3 className="skill-name">TypeScript</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Box size={32} /></div>
                <h3 className="skill-name">Docker</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Cloud size={32} /></div>
                <h3 className="skill-name">AWS</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Database size={32} /></div>
                <h3 className="skill-name">PostgreSQL</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><HardDrive size={32} /></div>
                <h3 className="skill-name">MongoDB</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Zap size={32} /></div>
                <h3 className="skill-name">Redis</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Layers size={32} /></div>
                <h3 className="skill-name">Next.js</h3>
              </div>
              <div ref={addToRefs} className="skill-card reveal">
                <div className="skill-icon"><Share2 size={32} /></div>
                <h3 className="skill-name">GraphQL</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="projects-section section-padding">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Featured <span className="neon-text">Projects</span></h2>
              <p className="section-desc">Showcasing high-performance digital solutions.</p>
            </div>
            <div className="projects-grid">
              {/* Project 1 */}
              <div ref={addToRefs} className="project-card reveal">
                <div className="project-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="ServePoint Dashboard" className="project-img" />
                  <div className="project-overlay">
                    <a href="#" className="project-link"><ExternalLink size={24} /></a>
                  </div>
                </div>
                <div className="project-info">
                  <h3 className="project-title">ServePoint Dashboard</h3>
                  <p className="project-desc">A high-performance enterprise analytics dashboard with real-time data visualization and complex state management.</p>
                  <div className="project-tags">
                    <span className="tag">React</span>
                    <span className="tag">TypeScript</span>
                    <span className="tag">GraphQL</span>
                  </div>
                </div>
              </div>
              
              {/* Project 2 */}
              <div ref={addToRefs} className="project-card reveal">
                <div className="project-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="360 Cafe" className="project-img" />
                  <div className="project-overlay">
                    <a href="#" className="project-link"><ExternalLink size={24} /></a>
                  </div>
                </div>
                <div className="project-info">
                  <h3 className="project-title">360 Cafe</h3>
                  <p className="project-desc">Immersive 3D web experience for a premium coffee brand, integrating WebGL and seamless animations.</p>
                  <div className="project-tags">
                    <span className="tag">Three.js</span>
                    <span className="tag">Next.js</span>
                    <span className="tag">Tailwind</span>
                  </div>
                </div>
              </div>

              {/* Project 3 */}
              <div ref={addToRefs} className="project-card reveal">
                <div className="project-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="School Management System" className="project-img" />
                  <div className="project-overlay">
                    <a href="#" className="project-link"><ExternalLink size={24} /></a>
                  </div>
                </div>
                <div className="project-info">
                  <h3 className="project-title">School Management System</h3>
                  <p className="project-desc">Scalable educational platform managing thousands of students, featuring role-based access and grade tracking.</p>
                  <div className="project-tags">
                    <span className="tag">Node.js</span>
                    <span className="tag">PostgreSQL</span>
                    <span className="tag">Express</span>
                  </div>
                </div>
              </div>

              {/* Project 4 */}
              <div ref={addToRefs} className="project-card reveal">
                <div className="project-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="DevConnect" className="project-img" />
                  <div className="project-overlay">
                    <a href="#" className="project-link"><ExternalLink size={24} /></a>
                  </div>
                </div>
                <div className="project-info">
                  <h3 className="project-title">DevConnect</h3>
                  <p className="project-desc">A modern freelance platform connecting top-tier developers with enterprise clients, featuring real-time chat.</p>
                  <div className="project-tags">
                    <span className="tag">Go</span>
                    <span className="tag">React</span>
                    <span className="tag">WebSockets</span>
                  </div>
                </div>
              </div>

              {/* Project 5 */}
              <div ref={addToRefs} className="project-card reveal">
                <div className="project-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="EcoShop E-commerce" className="project-img" />
                  <div className="project-overlay">
                    <a href="#" className="project-link"><ExternalLink size={24} /></a>
                  </div>
                </div>
                <div className="project-info">
                  <h3 className="project-title">EcoShop E-commerce</h3>
                  <p className="project-desc">High-conversion, lightning-fast e-commerce platform with a bespoke shopping cart and payment gateway integration.</p>
                  <div className="project-tags">
                    <span className="tag">Next.js</span>
                    <span className="tag">Stripe</span>
                    <span className="tag">Redis</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="certifications-section section-padding">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Professional <span className="neon-text">Certifications</span></h2>
              <p className="section-desc">Industry-recognized validations of technical expertise.</p>
            </div>
            <div className="certifications-grid">
              <div ref={addToRefs} className="cert-card reveal">
                <div className="cert-icon"><Award size={28} /></div>
                <div className="cert-info">
                  <h4 className="cert-title">AWS Certified Solutions Architect</h4>
                  <p className="cert-issuer">Amazon Web Services</p>
                </div>
              </div>
              <div ref={addToRefs} className="cert-card reveal">
                <div className="cert-icon"><Award size={28} /></div>
                <div className="cert-info">
                  <h4 className="cert-title">Professional Cloud Developer</h4>
                  <p className="cert-issuer">Google Cloud</p>
                </div>
              </div>
              <div ref={addToRefs} className="cert-card reveal">
                <div className="cert-icon"><Award size={28} /></div>
                <div className="cert-info">
                  <h4 className="cert-title">Meta Front-End Professional</h4>
                  <p className="cert-issuer">Meta / Coursera</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer / Contact Section */}
        <footer id="contact" className="footer-section">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-contact-info">
                <h2 className="section-title">Let's <span className="neon-text">Connect</span></h2>
                <p className="contact-desc">Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
                
                <div className="contact-methods">
                  <div className="contact-item">
                    <Mail size={24} />
                    <span>hello@devportfolio.com</span>
                  </div>
                  <div className="contact-item">
                    <MapPin size={24} />
                    <span>San Francisco, CA</span>
                  </div>
                </div>
                
                <div className="social-links">
                  <a href="#" className="social-link"><Github size={20} /></a>
                  <a href="#" className="social-link"><Linkedin size={20} /></a>
                  <a href="#" className="social-link"><Twitter size={20} /></a>
                </div>
              </div>
              
              <div className="footer-form-container">
                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" placeholder="John Doe" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" placeholder="john@example.com" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" rows="5" placeholder="Tell me about your project..." required></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary submit-btn">
                    Send Message <Send size={20} />
                  </button>
                </form>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2026 DevPortfolio. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
