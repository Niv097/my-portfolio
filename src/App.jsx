import React, { useState, useEffect, useCallback, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import ProjectCaseStudyModal from './components/ProjectCaseStudyModal';
import DeveloperTelemetryPill from './components/DeveloperTelemetryPill';
import AudioControllerPill from './components/AudioControllerPill';
import SystemRebootOverlay from './components/SystemRebootOverlay';
import GlobalSpotlight from './components/GlobalSpotlight';
import { CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from './data/portfolioData';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [isRebooting, setIsRebooting] = useState(false);
  const isManualNavRef = useRef(false);
  const manualNavTimerRef = useRef(null);

  const handleTriggerReboot = useCallback(() => {
    setIsRebooting(true);
  }, []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText(personalInfo.email);
    showToast('Email address copied to clipboard!');
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    } catch {
      // ignore
    }
  }, [showToast]);

  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      setActiveSection(sectionId);
      isManualNavRef.current = true;

      if (manualNavTimerRef.current) {
        clearTimeout(manualNavTimerRef.current);
      }

      element.scrollIntoView({ behavior: 'smooth' });

      manualNavTimerRef.current = setTimeout(() => {
        isManualNavRef.current = false;
      }, 850);
    }
  }, []);

  // Global Keyboard listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Scrollspy to automatically update active section indicator
  useEffect(() => {
    const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];

    const handleScroll = () => {
      if (isManualNavRef.current) return;

      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (manualNavTimerRef.current) clearTimeout(manualNavTimerRef.current);
    };
  }, []);

  // Dynamic Browser Tab Bar Title synced with Active Section & Tab Visibility
  useEffect(() => {
    const titles = {
      home: 'Niv Sapra | AI Systems Engineer & Full-Stack Developer',
      about: 'About Me | Portfolio',
      experience: 'Experience & Patents | Portfolio',
      skills: 'Tech Stack & Skills | Portfolio',
      projects: 'Projects & Systems | Portfolio',
      contact: 'Get In Touch | Portfolio'
    };

    const updateTitle = () => {
      if (document.hidden) {
        document.title = '⚡ Systems Online | Niv Sapra';
      } else {
        document.title = titles[activeSection] || titles.home;
      }
    };

    updateTitle();
    document.addEventListener('visibilitychange', updateTitle);
    return () => document.removeEventListener('visibilitychange', updateTitle);
  }, [activeSection]);

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 relative selection:bg-purple-500/30 selection:text-purple-200 overflow-x-hidden">
      {/* Global Interactive Cursor Spotlight */}
      <GlobalSpotlight />

      {/* System Reboot Simulation Overlay */}
      <SystemRebootOverlay
        isOpen={isRebooting}
        onComplete={() => {
          setIsRebooting(false);
          showToast('🚀 System Reboot Complete: NivOS v2.6.0 Online.');
        }}
      />

      {/* Interactive Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-16 right-4 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900/95 border border-purple-500/40 text-white shadow-2xl shadow-black/60 backdrop-blur-md animate-in fade-in slide-in-from-bottom-5 duration-300">
          <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Floating Island Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenResume={() => setResumeModalOpen(true)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onTriggerReboot={handleTriggerReboot}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onNavigate={scrollToSection}
          onOpenResume={() => setResumeModalOpen(true)}
          onSelectProject={(project) => setSelectedCaseStudy(project)}
          onTriggerReboot={handleTriggerReboot}
        />
        <About />
        <Experience />
        <Skills />
        <Projects onSelectProject={(project) => setSelectedCaseStudy(project)} />
        <Contact showToast={showToast} />
      </main>

      {/* Developer Telemetry Floating Pill (Bottom-Left) */}
      <DeveloperTelemetryPill onTriggerReboot={handleTriggerReboot} />

      {/* Persistent Audio Controller Floating Pill (Bottom-Right) */}
      <AudioControllerPill />

      {/* Footer */}
      <Footer />

      {/* Command Palette (Cmd + K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={scrollToSection}
        onOpenResume={() => setResumeModalOpen(true)}
        onCopyEmail={handleCopyEmail}
        onOpenProjectCaseStudy={(p) => setSelectedCaseStudy(p)}
        onTriggerReboot={handleTriggerReboot}
      />

      {/* Interactive Project Case Study Breakdown Modal */}
      <ProjectCaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />

      {/* Resume Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}

export default App;