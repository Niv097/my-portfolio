import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import AboutPage from './components/AboutPage';
import CaseStudyPage from './components/CaseStudyPage';
import ContactPage from './components/ContactPage';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import LegalPage from './components/LegalPage';
import Navbar from './components/Navbar';
import Resume from './components/ResumeModal';
import ServicesPage from './components/ServicesPage';
import WorksPage from './components/WorksPage';

function parseLocation() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash.replace(/^#/, '');
  return {
    path,
    filter: params.get('filter') || 'All',
    service: params.get('service') || '',
    hash,
  };
}

export default function App() {
  const [loc, setLoc] = useState(parseLocation);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [scrollPct, setScrollPct] = useState(0);
  const dialogRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? '' : curr));
    }, 2800);
  }, []);

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname.replace(/\/+$/, '') || '/';
    const nextHash = url.hash.replace(/^#/, '');

    window.history.pushState({}, '', `${nextPath}${url.search}${url.hash}`);
    setLoc({
      path: nextPath,
      filter: url.searchParams.get('filter') || 'All',
      service: url.searchParams.get('service') || '',
      hash: nextHash,
    });

    if (!nextHash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onPop = () => setLoc(parseLocation());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Scroll Progress Bar
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [loc.path]);

  // Scroll Reveal Observer (re-runs on route change)
  useEffect(() => {
    const els = document.querySelectorAll('[data-rv]');
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loc.path, loc.filter]);

  // Résumé Dialog Management
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (resumeOpen && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    } else if (!resumeOpen && dialog.open) {
      dialog.close();
    }
  }, [resumeOpen]);

  const renderPage = () => {
    if (loc.path === '/') {
      return (
        <HomePage
          navigate={navigate}
          onOpenResume={() => setResumeOpen(true)}
          showToast={showToast}
        />
      );
    }
    if (loc.path === '/works') {
      return <WorksPage navigate={navigate} initialFilter={loc.filter} />;
    }
    if (loc.path.startsWith('/works/')) {
      const slug = loc.path.replace('/works/', '');
      return <CaseStudyPage slug={slug} navigate={navigate} />;
    }
    if (loc.path === '/services') {
      return <ServicesPage navigate={navigate} hash={loc.hash} />;
    }
    if (loc.path === '/about') {
      return (
        <AboutPage
          navigate={navigate}
          onOpenResume={() => setResumeOpen(true)}
          showToast={showToast}
        />
      );
    }
    if (loc.path === '/contact') {
      return <ContactPage initialService={loc.service} showToast={showToast} />;
    }
    if (loc.path === '/privacy-policy') {
      return <LegalPage type="privacy" navigate={navigate} />;
    }
    if (loc.path === '/terms') {
      return <LegalPage type="terms" navigate={navigate} />;
    }
    return (
      <HomePage
        navigate={navigate}
        onOpenResume={() => setResumeOpen(true)}
        showToast={showToast}
      />
    );
  };

  return (
    <>
      <CustomCursor />
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollPct})` }}
        aria-hidden="true"
      />

      <Navbar
        route={loc.path}
        navigate={navigate}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main key={`${loc.path}${loc.filter}`} className="route-stage">
        {renderPage()}
      </main>

      <Footer
        navigate={navigate}
        onOpenResume={() => setResumeOpen(true)}
        showToast={showToast}
      />

      {/* Print-Ready Résumé Modal */}
      <dialog
        ref={dialogRef}
        className="site-dialog"
        aria-labelledby="resume-dialog-title"
        onClose={() => setResumeOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {resumeOpen && (
          <div className="dialog-inner">
            <div className="dialog-heading">
              <h2 id="resume-dialog-title" style={{ fontSize: '28px', letterSpacing: '-0.04em' }}>
                Resume
              </h2>
              <button
                type="button"
                className="icon-button"
                aria-label="Close resume dialog"
                onClick={() => setResumeOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <Resume />
          </div>
        )}
      </dialog>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
