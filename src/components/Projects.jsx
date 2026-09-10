import React, { useState } from 'react';
import { Github, ExternalLink, Sparkles, Check, BookOpen, Layers } from 'lucide-react';
import { projects } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const Projects = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Full-Stack', 'AI & Hardware', 'Web Apps'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative z-10 border-t border-slate-900 bg-slate-950/30 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/50 border border-purple-800/40 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles size={13} />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Highlighted Projects &amp; Case Studies
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Click any card to explore the full engineering case study, system architecture, and interactive prototype.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/20 scale-[1.02]'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid with Spotlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <SpotlightCard
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer flex flex-col justify-between !p-0 overflow-hidden"
            >
              <div>
                {/* Project Image Preview with Overlay */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent"></div>

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-purple-300 border border-purple-500/30">
                      {project.badge}
                    </span>
                    {project.hasPlayground && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 flex items-center gap-1">
                        <Sparkles size={10} />
                        <span>Interactive Demo</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <span className="text-xs text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 font-normal">
                      <BookOpen size={13} />
                      <span>Case Study</span>
                    </span>
                  </h3>

                  <p className="text-sm text-slate-300 mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  {project.highlights && (
                    <div className="space-y-1.5 mb-5">
                      {project.highlights.slice(0, 2).map((h, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-1.5 text-xs text-slate-400">
                          <Check size={13} className="text-purple-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{h}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2 mb-2">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-purple-950/40 border border-purple-800/30 text-purple-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 pt-3 flex items-center justify-between border-t border-slate-800/60 bg-slate-950/20">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(project);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors"
                >
                  <BookOpen size={14} />
                  <span>Read Case Study</span>
                </button>

                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    title="Source Code"
                  >
                    <Github size={16} />
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    title="Live Demo"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* GitHub Repos CTA Banner */}
        <div className="mt-16 p-8 rounded-2xl glass-card text-center max-w-3xl mx-auto border border-purple-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <h3 className="text-xl font-bold text-white mb-2">Want to explore all public repositories?</h3>
          <p className="text-sm text-slate-400 mb-5 max-w-xl mx-auto">
            I regularly publish full-stack architectures, algorithms, and developer experiments to GitHub.
          </p>
          <a
            href="https://github.com/Niv097"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all hover:scale-105"
          >
            <Github size={16} />
            <span>Visit @Niv097 on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
