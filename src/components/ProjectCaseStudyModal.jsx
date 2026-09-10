import React, { useEffect } from 'react';
import { X, Github, ExternalLink, Cpu, CheckCircle2, Layers, AlertCircle, ArrowUpRight } from 'lucide-react';
import GesturePlayground from './GesturePlayground';

const ProjectCaseStudyModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-2xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#0A0E1A] border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#070A12]/90 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/60">
              {project.badge}
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline">• Case Study &amp; Architecture</span>
          </div>

          <div className="flex items-center gap-2">
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800 rounded border border-slate-700">
              ESC
            </kbd>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 text-slate-200">
          {/* Project Title & Subtitle */}
          <div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-purple-300 font-medium max-w-2xl leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Metrics Bar (if available) */}
          {caseStudy?.metrics && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {caseStudy.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 text-center"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
                    {metric.value}
                  </div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Interactive Simulation (for Gesture Project) */}
          {project.hasPlayground && (
            <div>
              <GesturePlayground />
            </div>
          )}

          {/* Problem & Solution Breakdown */}
          {caseStudy && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Problem Card */}
              <div className="p-6 rounded-2xl bg-red-950/15 border border-red-900/30 space-y-3">
                <div className="flex items-center gap-2 text-red-400 font-bold text-sm uppercase tracking-wider">
                  <AlertCircle size={16} />
                  <span>The Engineering Problem</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {caseStudy.problem}
                </p>
              </div>

              {/* Solution Card */}
              <div className="p-6 rounded-2xl bg-emerald-950/15 border border-emerald-900/30 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wider">
                  <CheckCircle2 size={16} />
                  <span>The Technical Solution</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>
            </div>
          )}

          {/* Architecture Pipeline */}
          {caseStudy?.architecture && (
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-purple-400 font-bold text-sm uppercase tracking-wider">
                <Layers size={16} />
                <span>System Architecture &amp; Data Pipeline</span>
              </div>
              <div
                className="text-xs sm:text-sm text-slate-300 font-mono bg-black/40 p-4 rounded-xl border border-slate-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: caseStudy.architecture }}
              ></div>
            </div>
          )}

          {/* Engineering Challenges */}
          {caseStudy?.challenges && (
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Cpu size={16} className="text-cyan-400" />
                <span>Key Engineering Hurdles &amp; Optimization</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-900/40 p-4 rounded-xl border border-slate-800/80">
                {caseStudy.challenges}
              </p>
            </div>
          )}

          {/* Tech Stack Chips */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Technologies &amp; Libraries Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-purple-950/50 border border-purple-800/40 text-purple-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-800 bg-[#070A12] flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            Close Breakdown
          </button>

          <div className="flex items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              <Github size={14} />
              <span>GitHub Repo</span>
            </a>

            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:opacity-90 transition-opacity shadow-md shadow-purple-600/20"
            >
              <span>Live Project</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCaseStudyModal;
