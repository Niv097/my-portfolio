import React from 'react';
import { Code, Palette, Zap, MapPin, Sparkles, Award, Cpu, CheckCircle2 } from 'lucide-react';
import { personalInfo, stats } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-24 relative z-10 border-t border-slate-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/50 border border-purple-800/40 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles size={13} />
            <span>Get To Know Me</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Engineering with Passion &amp; Purpose
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            A snapshot of my developer journey, technical philosophy, and what drives my work.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Profile & Bio Card (md:col-span-7) */}
          <div className="md:col-span-7 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group">
            {/* Top decorative gradient line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400"></div>

            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="relative">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-purple-500/40 shadow-xl shadow-purple-500/10 group-hover:border-purple-400 transition-colors">
                    <img
                      src={personalInfo.avatar}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-emerald-500/90 text-black text-[10px] font-bold uppercase tracking-wider border border-white/20 shadow">
                    Active
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">{personalInfo.name}</h3>
                  <p className="text-purple-300 font-medium text-sm sm:text-base mb-2">{personalInfo.title}</p>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin size={14} className="text-purple-400" />
                    <span>Based in {personalInfo.location} • Available Globally (Remote)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3.5 text-slate-300 text-sm sm:text-base leading-relaxed">
                {personalInfo.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Banner graphic badge */}
              <div className="p-3 sm:p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <div className="flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                  <Cpu size={16} className="text-cyan-400 shrink-0" />
                  <span>Passionate about Human-Computer Interaction &amp; Computer Vision</span>
                </div>
                <span className="text-[11px] font-mono text-purple-400 bg-purple-950/60 px-2.5 py-1 rounded-md border border-purple-800/40 shrink-0 self-start sm:self-auto">
                  EST. 2021
                </span>
              </div>
            </div>
          </div>

          {/* Stats & Quick Numbers Card (md:col-span-5) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="glass-card rounded-2xl p-6 sm:p-7 relative overflow-hidden flex-1">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider mb-6">
                <Award size={15} className="text-yellow-400" />
                <span>Impact &amp; Milestones</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-purple-500/40 transition-colors"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-400 font-medium mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Values Card */}
            <div className="glass-card rounded-2xl p-6 sm:p-7">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-purple-400" />
                <span>Core Engineering Standards</span>
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 font-bold">•</span>
                  <span><strong>Clean &amp; Maintainable Code:</strong> Modular components, typed interfaces, and clear documentation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold">•</span>
                  <span><strong>Performance-First:</strong> Optimized asset pipelines, efficient state management, and minimal runtime lag.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span><strong>Human-Centric UX:</strong> Accessibility, smooth micro-interactions, and intuitive navigation flows.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Three Specialization Pillars */}
          <div className="md:col-span-4 glass-card-interactive rounded-2xl p-6 sm:p-7">
            <div className="w-12 h-12 rounded-xl bg-purple-950/80 border border-purple-800/50 flex items-center justify-center text-purple-400 mb-4 shadow-md shadow-purple-900/30">
              <Code size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Full-Stack &amp; Enterprise Workflows</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Engineering scalable platforms with React, Next.js, Node.js, MongoDB, and .NET. Specializing in mission-critical case management and secure API integrations.
            </p>
          </div>

          <div className="md:col-span-4 glass-card-interactive rounded-2xl p-6 sm:p-7">
            <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-800/50 flex items-center justify-center text-cyan-400 mb-4 shadow-md shadow-cyan-900/30">
              <Cpu size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">AI &amp; Model Context Protocol (MCP)</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Designing structured context architecture using MCP and n8n orchestration graphs. Building intelligent tool-calling agents and prompt pipelines.
            </p>
          </div>

          <div className="md:col-span-4 glass-card-interactive rounded-2xl p-6 sm:p-7">
            <div className="w-12 h-12 rounded-xl bg-amber-950/80 border border-amber-800/50 flex items-center justify-center text-amber-400 mb-4 shadow-md shadow-amber-900/30">
              <Award size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Embedded &amp; Sensor Innovations</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              2 officially filed Indian Patents (IPR) in adaptive sensor automation. Experienced with Raspberry Pi, microcontrollers, circuits, and Python hardware control.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
