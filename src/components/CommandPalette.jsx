import React, { useState, useEffect, useRef } from 'react';
import { Search, Compass, FileText, Mail, Github, Linkedin, ExternalLink, ArrowRight, CornerDownLeft, X, Sparkles, RotateCcw } from 'lucide-react';
import { personalInfo, projects } from '../data/portfolioData';

const CommandPalette = ({ isOpen, onClose, onNavigate, onOpenResume, onCopyEmail, onOpenProjectCaseStudy, onTriggerReboot }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = [
    { id: 'nav-home', title: 'Go to Home', category: 'Navigation', icon: Compass, action: () => onNavigate('home') },
    { id: 'nav-about', title: 'Go to About Me', category: 'Navigation', icon: Compass, action: () => onNavigate('about') },
    { id: 'nav-exp', title: 'Go to Experience, Education & Patents', category: 'Navigation', icon: Compass, action: () => onNavigate('experience') },
    { id: 'nav-skills', title: 'Go to Skills & Tech Stack', category: 'Navigation', icon: Compass, action: () => onNavigate('skills') },
    { id: 'nav-projects', title: 'Go to Projects', category: 'Navigation', icon: Compass, action: () => onNavigate('projects') },
    { id: 'nav-contact', title: 'Go to Contact', category: 'Navigation', icon: Compass, action: () => onNavigate('contact') },
    
    { id: 'act-reboot', title: 'Reboot System (Simulate Windows Update)', category: 'System', icon: RotateCcw, action: onTriggerReboot },
    { id: 'act-resume', title: 'Preview & Download Resume / CV', category: 'Actions', icon: FileText, action: onOpenResume },
    { id: 'act-email', title: 'Copy Email (sapraniv.v@gmail.com)', category: 'Actions', icon: Mail, action: onCopyEmail },
    
    { id: 'ext-gh', title: 'Open GitHub Profile (@Niv097)', category: 'External Links', icon: Github, action: () => window.open(personalInfo.github, '_blank') },
    { id: 'ext-li', title: 'Open LinkedIn Profile', category: 'External Links', icon: Linkedin, action: () => window.open(personalInfo.linkedin, '_blank') },
    
    ...projects.map((p) => ({
      id: `proj-${p.id}`,
      title: `View Case Study: ${p.title}`,
      category: 'Projects',
      icon: Sparkles,
      action: () => onOpenProjectCaseStudy(p)
    }))
  ];

  const filtered = query.trim() === ''
    ? actions
    : actions.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-150">
      <div className="relative w-full max-w-xl bg-[#0F172A] border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-[#0B0F19]">
          <Search size={18} className="text-purple-400 shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command or search (e.g. 'resume', 'skills', 'fidu')..."
            className="w-full bg-transparent text-white placeholder-slate-500 text-sm focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Action List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-slate-800/40">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              No matching commands found for "{query}".
            </div>
          ) : (
            filtered.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === selectedIndex;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors ${
                    isSelected
                      ? 'bg-purple-600/30 text-white border border-purple-500/40'
                      : 'text-slate-300 hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate mr-2">
                    <Icon size={16} className={isSelected ? 'text-purple-300' : 'text-slate-400'} />
                    <span className="text-xs sm:text-sm font-medium truncate">{item.title}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                      {item.category}
                    </span>
                    {isSelected && <CornerDownLeft size={13} className="text-purple-300" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Command Palette Footer */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#090D16] border-t border-slate-800 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700">↑↓</kbd> to navigate
            </span>
            <span>
              <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700">↵</kbd> to select
            </span>
            <span>
              <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700">esc</kbd> to dismiss
            </span>
          </div>
          <span className="text-purple-400 font-medium">Cmd + K</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
