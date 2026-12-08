import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { capabilities, personalInfo } from '../data/siteData';
import DeviceMockup from './DeviceMockups';
import SlideArrow from './SlideArrow';

export default function Navbar({ route, navigate, onOpenResume }) {
  const [solid, setSolid] = useState(route !== '/');
  const [ddOpen, setDdOpen] = useState(false);
  const [hoveredSvc, setHoveredSvc] = useState(capabilities[0]);
  const [mobOpen, setMobOpen] = useState(false);
  const ddRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const update = () => {
      if (route !== '/') {
        setSolid(true);
      } else {
        setSolid(window.scrollY > 520);
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [route]);

  useEffect(() => {
    setDdOpen(false);
    setMobOpen(false);
  }, [route]);

  useEffect(() => {
    if (!ddOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setDdOpen(false);
    };
    const onClick = (e) => {
      if (
        ddRef.current &&
        !ddRef.current.contains(e.target) &&
        btnRef.current &&
        !btnRef.current.contains(e.target)
      ) {
        setDdOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [ddOpen]);

  const isWorks = route.startsWith('/works');
  const isServices = route.startsWith('/services');
  const isAbout = route.startsWith('/about');
  const isContact = route.startsWith('/contact');

  const goService = (id) => {
    setDdOpen(false);
    navigate(`/services#${id}`);
  };

  return (
    <>
      <header className={`hd ${solid ? 'solid' : ''}`}>
        <div className="hd-inner">
          <button
            type="button"
            className="logo"
            onClick={() => navigate('/')}
            aria-label="Niv Sapra Home"
          >
            Niv<span className="logo-dot">.</span>
          </button>

          <nav className="nav-pill" aria-label="Main">
            <button
              type="button"
              className={`nav-item ${isWorks ? 'active' : ''}`}
              onClick={() => navigate('/works')}
            >
              Works
            </button>
            <button
              ref={btnRef}
              type="button"
              className={`nav-item ${isServices ? 'active' : ''}`}
              aria-expanded={ddOpen}
              aria-controls="dd-services"
              onClick={() => setDdOpen((o) => !o)}
            >
              Services <ChevronDown size={14} />
            </button>
            <button
              type="button"
              className={`nav-item ${isAbout ? 'active' : ''}`}
              onClick={() => navigate('/about')}
            >
              About
            </button>
            <button
              type="button"
              className={`nav-item ${isContact ? 'active' : ''}`}
              onClick={() => navigate('/contact')}
            >
              Contact
            </button>
          </nav>

          <div className="hd-cta-wrap">
            <button
              type="button"
              className="btn acc"
              onClick={() => navigate('/contact')}
            >
              <span>Hire Niv</span>
              <span className="btn-circle">
                <SlideArrow size={15} />
              </span>
            </button>
            <button
              type="button"
              className="mob-menu-btn"
              aria-label="Open menu"
              onClick={() => setMobOpen(true)}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Services Frosted Dropdown */}
      <div
        ref={ddRef}
        id="dd-services"
        role="menu"
        className={`dd ${ddOpen ? 'open' : ''}`}
        aria-hidden={!ddOpen}
      >
        <div className="dd-list">
          {capabilities.map((cap) => (
            <button
              key={cap.id}
              type="button"
              role="menuitem"
              className={`dd-row ${hoveredSvc.id === cap.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredSvc(cap)}
              onFocus={() => setHoveredSvc(cap)}
              onClick={() => goService(cap.id)}
            >
              <div className="dd-row-left">
                <span className="dd-num">{cap.number}</span>
                <div>
                  <div className="dd-title">{cap.title}</div>
                  <div className="dd-sub">{cap.timing}</div>
                </div>
              </div>
              <SlideArrow size={14} />
            </button>
          ))}
        </div>

        <div className="dd-side">
          <div className="dd-img">
            <DeviceMockup type={hoveredSvc.mockupType} compact />
          </div>
          <div>
            <p style={{ fontSize: '12.5px', lineHeight: 1.5, color: 'var(--ink-2)', marginBottom: '10px' }}>
              {hoveredSvc.shortDesc}
            </p>
            <div className="dd-side-links">
              <button
                type="button"
                className="u-link"
                onClick={() => {
                  setDdOpen(false);
                  navigate('/services');
                }}
              >
                All capabilities
              </button>
              <button
                type="button"
                className="u-link"
                onClick={() => {
                  setDdOpen(false);
                  navigate('/contact');
                }}
              >
                Hire Niv
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobOpen && (
        <div className="mob-drawer" role="dialog" aria-label="Mobile navigation">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="logo">
              {personalInfo.name}
              <span className="logo-dot">.</span>
            </span>
            <button
              type="button"
              className="icon-button"
              aria-label="Close menu"
              onClick={() => setMobOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBlock: 'auto' }}>
            {[
              { label: 'Home', path: '/' },
              { label: 'Works', path: '/works' },
              { label: 'Services', path: '/services' },
              { label: 'About', path: '/about' },
              { label: 'Contact', path: '/contact' },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                style={{
                  textAlign: 'left',
                  fontSize: '36px',
                  fontWeight: 600,
                  letterSpacing: '-0.04em',
                }}
                onClick={() => navigate(item.path)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="u-link"
              style={{ alignSelf: 'flex-start', marginTop: '8px' }}
              onClick={() => {
                setMobOpen(false);
                onOpenResume();
              }}
            >
              View Resume
            </button>
          </div>

          <button
            type="button"
            className="btn acc"
            onClick={() => navigate('/contact')}
          >
            <span>Hire Me</span>
            <span className="btn-circle">
              <SlideArrow size={16} />
            </span>
          </button>
        </div>
      )}
    </>
  );
}
