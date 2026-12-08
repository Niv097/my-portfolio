import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/siteData';
import SlideArrow from './SlideArrow';

export default function Hero({ navigate, onOpenResume }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="ahw" aria-labelledby="hero-title">
      <div className="ah-frame">
        {/* Left Luminous Light-Gold Stage */}
        <div className="ah-hero">
          <div className="ah-glow" aria-hidden="true" />
          <div className="ah-haze" aria-hidden="true" />

          <div className="ah-top-row">
            <button
              type="button"
              className="ah-logo"
              onClick={() => navigate('/')}
            >
              <img src={personalInfo.avatar} alt={personalInfo.name} />
              <span>{personalInfo.name}</span>
            </button>
            <span className="ah-status-chip">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{personalInfo.location}</span>
            </span>
          </div>

          <div className="ah-hero-main">
            <p className="ah-role-line">Software Developer &amp; AI Systems Engineer</p>
            <h1 id="hero-title" className="ah-headline">
              I build scalable web systems, <em>AI workflows</em>, and sensor-driven hardware.
            </h1>
            <p className="ah-subcopy">
              Software Developer at <strong>Lumien-India</strong> building i4C cybercrime case workflows. Previously AI &amp; MCP engineering at <strong>ARInspects</strong>, with 2 officially filed Indian Patents (IPR).
            </p>

            <div className="ah-actions">
              <button
                type="button"
                className="btn ink"
                onClick={() => scrollTo('works')}
              >
                <span>View my work</span>
                <span className="btn-circle">
                  <SlideArrow size={15} />
                </span>
              </button>

              <button
                type="button"
                className="btn white"
                onClick={() => navigate('/contact')}
              >
                <span>Hire Niv</span>
                <span className="btn-circle">
                  <SlideArrow size={15} />
                </span>
              </button>
            </div>
          </div>

          <div className="ah-metrics-bar">
            <div className="ah-metric">
              <strong className="tn">5</strong>
              <span>Industry roles &amp; internships</span>
            </div>
            <div className="ah-metric">
              <strong className="tn">2</strong>
              <span>Filed Indian patents (IPR)</span>
            </div>
          </div>
        </div>

        {/* Right Pure-White Drawer Panel */}
        <aside className="ah-panel">
          <nav className="ah-pnav" aria-label="Hero navigation">
            <button type="button" onClick={() => scrollTo('works')}>
              Work
            </button>
            <button type="button" onClick={() => navigate('/about')}>
              About
            </button>
            <button type="button" onClick={() => navigate('/services')}>
              Services
            </button>
            <button type="button" onClick={() => navigate('/contact')}>
              Contact
            </button>
          </nav>

          <div className="ah-stack-card">
            <div className="ah-stack-head">
              <span className="mono" style={{ fontSize: '10.5px', color: 'var(--acc-deep)' }}>
                CORE STACK
              </span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="ah-social-icon">
                  <Github size={15} />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="ah-social-icon">
                  <Linkedin size={15} />
                </a>
              </div>
            </div>
            <p style={{ fontSize: '14px', lineHeight: 1.55, color: 'var(--ink-2)' }}>
              Full-stack JavaScript &amp; .NET backends, Model Context Protocol (MCP) tool servers, and Raspberry Pi hardware.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {['React / Next.js', 'Node.js', 'Python', 'MCP & n8n', 'SQL', 'C# / .NET'].map((item) => (
                <span className="tag-pill" key={item}>{item}</span>
              ))}
            </div>
            <button
              type="button"
              className="u-link"
              style={{ alignSelf: 'flex-start', fontSize: '12.5px' }}
              onClick={() => navigate('/works')}
            >
              Explore selected projects <ArrowUpRight size={13} />
            </button>
          </div>

          <div className="ah-cv-block">
            <span className="ah-cv-label">Resume</span>
            <div className="ah-cv-card">
              <div>
                <strong>{personalInfo.name}</strong>
                <span>Software Developer · Lumien-India</span>
              </div>
              <a
                href="/Niv-Sapra-Resume.pdf"
                download="Niv-Sapra-Resume.pdf"
                className="btn acc ah-cv-btn"
              >
                <span>Download CV</span>
                <span className="btn-circle">
                  <SlideArrow size={15} />
                </span>
              </a>
              <div className="ah-cv-meta">
                <button type="button" onClick={onOpenResume}>
                  View in browser
                </button>
                <button type="button" onClick={() => scrollTo('resume')}>
                  Jump to section
                </button>
              </div>
            </div>
          </div>

          <div className="ah-avail">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Open for software roles &amp; collaborations</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
