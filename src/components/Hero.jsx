import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Sparkles, FileText, Terminal as TerminalIcon, Eye } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import ConstellationCanvas from './ConstellationCanvas';
import InteractiveTerminal from './InteractiveTerminal';
import DecryptedText from './DecryptedText';
import { sound } from '../utils/audio';

const Hero = ({ onNavigate, onOpenResume, onSelectProject, onTriggerReboot }) => {
  const [heroMode, setHeroMode] = useState('visual'); // 'visual' | 'terminal'

  const toggleHeroMode = (mode) => {
    sound.playPop(550);
    setHeroMode(mode);
  };

  return (
    <section id="home" className="relative min-h-[calc(100vh-2rem)] flex flex-col justify-start pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-16 overflow-hidden">
      {/* Interactive Neural Constellation Canvas */}
      <ConstellationCanvas />

      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none animate-pulse-glow"></div>
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-indigo-600/15 rounded-full blur-[110px] pointer-events-none"></div>

      {/* Decorative Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      ></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        {/* Dual Mode Switcher (Visual vs CLI Terminal) */}
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-xl mb-8 shadow-lg shadow-black/40 max-w-full">
          <button
            onClick={() => toggleHeroMode('visual')}
            className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              heroMode === 'visual'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm shadow-purple-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye size={13} />
            <span>Showcase</span>
          </button>

          <button
            onClick={() => toggleHeroMode('terminal')}
            className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              heroMode === 'terminal'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm shadow-purple-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <TerminalIcon size={13} className="text-cyan-400" />
            <span>Terminal (CLI)</span>
          </button>
        </div>

        {heroMode === 'terminal' ? (
          /* Interactive CLI Mode with safe vertical padding */
          <div className="animate-in zoom-in-95 fade-in duration-200 w-full pt-2">
            <InteractiveTerminal
              onNavigate={onNavigate}
              onOpenResume={onOpenResume}
              onSelectProject={onSelectProject}
              onTriggerReboot={onTriggerReboot}
            />
          </div>
        ) : (
          /* Visual Showcase Mode */
          <div className="animate-in fade-in duration-300">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/60 text-purple-300 text-xs font-medium mb-6 backdrop-blur-md shadow-inner shadow-purple-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="truncate max-w-[260px] sm:max-w-none">Open for Software Engineering Roles &amp; Projects</span>
              <Sparkles size={13} className="text-yellow-400 shrink-0" />
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4 sm:mb-6 leading-[1.15]">
              Building Intelligent &amp; Scalable{' '}
              <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400">
                Digital Experiences
              </span>
            </h1>

            {/* Subtitle / Role with Hacker Scramble Name Reveal */}
            <p className="text-base sm:text-xl md:text-2xl font-medium text-slate-300 mb-4 sm:mb-6 max-w-3xl mx-auto">
              I'm <DecryptedText text="Niv Sapra" className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-200 font-bold border-b border-purple-500/40 pb-0.5" /> — Full-Stack Developer &amp; AI Systems Engineer
            </p>

            {/* Value Proposition */}
            <p className="text-xs sm:text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2">
              {personalInfo.roleTagline} Focused on writing clean, modular code, orchestrating intelligent GenAI workflows, and inventing real-world hardware systems.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-12">
              <button
                onClick={() => {
                  sound.playPop(700);
                  onNavigate('projects');
                }}
                className="flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 transition-all duration-300 shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore Work</span>
                <ArrowUpRight size={16} />
              </button>

              <button
                onClick={() => {
                  sound.playPop(550);
                  onNavigate('contact');
                }}
                className="flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-purple-500/50 hover:text-white transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-[0.98]"
              >
                <Mail size={16} className="text-purple-400" />
                <span>Contact Me</span>
              </button>

              <button
                onClick={() => {
                  sound.playPop(500);
                  onOpenResume();
                }}
                className="flex items-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl font-medium text-xs sm:text-sm text-slate-300 bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 hover:text-white transition-all duration-300"
              >
                <FileText size={16} className="text-indigo-400" />
                <span>Resume / CV</span>
              </button>
            </div>

            {/* Social Link Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-16">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick(600)}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800/80 transition-all duration-200 text-xs sm:text-sm"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick(600)}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800/80 transition-all duration-200 text-xs sm:text-sm"
              >
                <Linkedin size={15} className="text-blue-400" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                onClick={() => sound.playClick(600)}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800/80 transition-all duration-200 text-xs sm:text-sm"
              >
                <Mail size={15} className="text-pink-400" />
                <span>Email</span>
              </a>
            </div>

            {/* Tech Stack Ticker / Pills */}
            <div className="pt-5 border-t border-slate-800/80 max-w-3xl mx-auto">
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-500 font-semibold mb-2.5">
                Core Technology Stack &amp; Specializations
              </p>
              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium text-slate-300">
                {['React.js', 'Next.js', 'Node.js', 'Model Context Protocol (MCP)', 'Python', 'C / C++', '.NET', 'Raspberry Pi', 'MongoDB', 'REST APIs'].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-slate-900/70 border border-slate-800/80 text-slate-300 hover:border-purple-500/40 hover:text-white transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Scroll indicator */}
        <button
          onClick={() => {
            sound.playClick(500);
            onNavigate('about');
          }}
          className="inline-flex items-center justify-center mt-8 sm:mt-12 p-2 text-slate-500 hover:text-purple-400 transition-colors animate-bounce focus:outline-none"
          aria-label="Scroll to About section"
        >
          <ArrowDown size={18} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
