import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ArrowUpRight, Volume2, VolumeX, RotateCcw, Terminal } from 'lucide-react';
import { sound } from '../utils/audio';
import DecryptedText from './DecryptedText';

const Navbar = ({ activeSection, onNavigate, onOpenResume, onTriggerReboot }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(sound.isEnabled());

  // Automatically close mobile menu when the user scrolls the page
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleScroll = () => {
      setMobileMenuOpen(false);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' }
  ];

  const handleItemClick = (id) => {
    sound.playClick(750);
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const handleToggleSound = () => {
    const newState = sound.toggle();
    setIsSoundOn(newState);
  };

  return (
    <>
      {/* Mobile Drawer Backdrop Overlay (close on tap outside) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] md:hidden animate-in fade-in duration-200"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Floating Island Navbar */}
      <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] max-w-4xl transition-all duration-300">
        <div className="flex items-center justify-between px-3 sm:px-4 py-2 rounded-full bg-[#080C16]/90 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/80">
          {/* Logo / Brand Initials */}
          <button
            onClick={() => handleItemClick('home')}
            className="flex items-center gap-2.5 focus:outline-none group shrink-0"
            aria-label="Scroll to top"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-sm shadow-purple-500/30 shrink-0">
              <div className="w-full h-full bg-[#0A0E1A] rounded-full flex items-center justify-center text-purple-300 group-hover:text-cyan-300 transition-colors">
                <Terminal size={14} />
              </div>
            </div>
            <div className="w-[72px] hidden sm:inline-block text-left overflow-hidden whitespace-nowrap shrink-0">
              <DecryptedText
                text="Niv Sapra"
                className="text-sm font-bold text-white tracking-tight group-hover:text-purple-300 transition-colors"
              />
            </div>
          </button>

          {/* Desktop Nav Items (visible on md screens >= 768px) */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-950/60 px-2 py-1 rounded-full border border-slate-800/80">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`px-3.5 py-1 text-xs font-medium rounded-full transition-colors duration-150 ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-sm shadow-purple-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Island Tools */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Reboot System Simulation Button */}
            <button
              onClick={() => {
                sound.playClick(650);
                if (onTriggerReboot) onTriggerReboot();
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 text-xs font-medium transition-all hover:scale-105 active:scale-95 shadow-sm"
              title="Simulate Windows Update & System Reboot"
              aria-label="Reboot NivOS System"
            >
              <RotateCcw size={12} className="text-amber-400" />
              <span>Reboot</span>
            </button>

            {/* Resume Button */}
            <button
              onClick={() => {
                sound.playPop(500);
                onOpenResume();
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-medium transition-all"
            >
              <FileText size={13} className="text-indigo-400" />
              <span>Resume</span>
            </button>

            {/* Primary Contact CTA Button */}
            <button
              onClick={() => handleItemClick('contact')}
              className="flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:opacity-95 shadow-md shadow-purple-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Contact</span>
              <ArrowUpRight size={13} />
            </button>

            {/* Mobile Menu Toggle (visible on screens < 768px) */}
            <button
              onClick={() => {
                sound.playClick(500);
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden p-1.5 rounded-full text-slate-300 hover:text-white bg-slate-900 border border-slate-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 p-4 rounded-3xl bg-[#080C16]/98 backdrop-blur-2xl border border-white/10 shadow-2xl animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-800 flex flex-col gap-2">
                <button
                  onClick={handleToggleSound}
                  className="flex items-center justify-between px-4 py-2 rounded-xl text-xs text-slate-300 bg-slate-900 border border-slate-800"
                >
                  <span className="flex items-center gap-2">
                    {isSoundOn ? <Volume2 size={14} className="text-purple-400" /> : <VolumeX size={14} />}
                    <span>Tactile UI Audio FX</span>
                  </span>
                  <span className="font-mono text-purple-300">{isSoundOn ? 'ENABLED' : 'MUTED'}</span>
                </button>


                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-800 hover:bg-slate-800"
                >
                  <FileText size={14} className="text-purple-400" />
                  <span>Preview Resume / CV</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onTriggerReboot) onTriggerReboot();
                  }}
                  className="flex items-center justify-between px-4 py-2 rounded-xl text-xs text-yellow-300 bg-yellow-950/40 border border-yellow-800/50 hover:bg-yellow-900/50"
                >
                  <span className="flex items-center gap-2">
                    <RotateCcw size={14} className="text-yellow-400" />
                    <span>Reboot NivOS System</span>
                  </span>
                  <span className="font-mono text-[10px] text-yellow-400">Windows Update</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
