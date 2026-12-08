import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { capabilities, personalInfo } from '../data/siteData';
import SlideArrow from './SlideArrow';

export default function Footer({ navigate, onOpenResume, showToast }) {
  const [copied, setCopied] = useState(false);
  const [wordExpanded, setWordExpanded] = useState(false);
  const wordRef = useRef(null);

  useEffect(() => {
    const el = wordRef.current;
    if (!el || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setWordExpanded(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      showToast('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div>
            <span className="ft-label">Say hello</span>
            <div className="ft-email-row">
              <a className="ft-email" href={`mailto:${personalInfo.email}`}>
                {personalInfo.email}
              </a>
              <button
                type="button"
                className="ft-email-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>
            <div style={{ marginTop: '18px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600 }}>
              <span className="pulse-dot" aria-hidden="true" />
              <span>Open for software engineering roles</span>
            </div>
            <p style={{ marginTop: '6px', fontSize: '13px', color: 'var(--mute)' }}>
              {personalInfo.location} · Remote &amp; On-site
            </p>
          </div>

          <div>
            <span className="ft-label">Site</span>
            <div className="ft-links">
              <button type="button" onClick={() => navigate('/works')}>Works</button>
              <button type="button" onClick={() => navigate('/about')}>About</button>
              <button type="button" onClick={() => navigate('/contact')}>Contact</button>
              <button type="button" onClick={onOpenResume}>Resume (PDF)</button>
            </div>
          </div>

          <div>
            <span className="ft-label">Capabilities</span>
            <div className="ft-links">
              {capabilities.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => navigate(`/services#${c.id}`)}
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="ft-label">Follow</span>
            <div className="ft-links">
              <a href={personalInfo.github} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                GitHub <ArrowUpRight size={14} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                LinkedIn <ArrowUpRight size={14} />
              </a>
              <button type="button" onClick={() => navigate('/contact')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--acc-deep)', fontWeight: 600 }}>
                Hire Niv <SlideArrow size={13} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={wordRef}
          className={`ft-word ${wordExpanded ? 'is-expanded' : ''}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1000 190"
            width="100%"
            preserveAspectRatio="xMidYMid meet"
            style={{ display: 'block', overflow: 'visible' }}
          >
            <text
              x="0"
              y="168"
              textLength="1000"
              lengthAdjust="spacing"
              fill="currentColor"
              style={{
                fontFamily: 'var(--fd)',
                fontWeight: 800,
                fontSize: '210px',
                textTransform: 'uppercase',
              }}
            >
              NIV SAPRA
            </text>
          </svg>
        </div>

        <div className="ft-legal">
          <span>© 2026 {personalInfo.name}. Software Developer &amp; AI Systems Engineer.</span>
          <div className="ft-legal-right">
            <button type="button" onClick={() => navigate('/privacy-policy')}>Privacy</button>
            <button type="button" onClick={() => navigate('/terms')}>Terms</button>
            <button
              type="button"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 600, color: 'var(--ink)' }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Back to top <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
