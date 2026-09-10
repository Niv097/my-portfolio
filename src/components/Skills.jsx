import React from 'react';
import { Layout, Server, Database, Cpu, Palette, Sparkles, CheckCircle2 } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const getCategoryIcon = (iconName) => {
  switch (iconName) {
    case 'Layout':
      return <Layout className="w-5 h-5 text-purple-400" />;
    case 'Server':
      return <Server className="w-5 h-5 text-cyan-400" />;
    case 'Database':
      return <Database className="w-5 h-5 text-emerald-400" />;
    case 'Cpu':
      return <Cpu className="w-5 h-5 text-indigo-400" />;
    case 'Palette':
      return <Palette className="w-5 h-5 text-pink-400" />;
    default:
      return <Sparkles className="w-5 h-5 text-purple-400" />;
  }
};

const getLevelBadgeClass = (level) => {
  switch (level) {
    case 'Advanced':
      return 'bg-purple-950/70 text-purple-300 border-purple-800/50';
    case 'Proficient':
      return 'bg-cyan-950/70 text-cyan-300 border-cyan-800/50';
    case 'Familiar':
      return 'bg-slate-800 text-slate-400 border-slate-700';
    default:
      return 'bg-slate-800 text-slate-300 border-slate-700';
  }
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative z-10 border-t border-slate-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-800/40 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles size={13} />
            <span>Technical Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Skills &amp; Technology Stack
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            A structured breakdown of languages, frameworks, databases, and development tooling I utilize daily.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((group, idx) => (
            <div
              key={idx}
              className="glass-card-interactive rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Top gradient border highlight */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500 opacity-70"></div>

              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center">
                    {getCategoryIcon(group.icon)}
                  </div>
                  <h3 className="text-lg font-bold text-white">{group.category}</h3>
                </div>

                {/* Skills list */}
                <div className="space-y-3">
                  {group.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0 mr-2">
                        <CheckCircle2 size={14} className="text-purple-400 shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-slate-200 truncate">{skill.name}</span>
                      </div>
                      <span
                        className={`text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded-md border shrink-0 ${getLevelBadgeClass(
                          skill.level
                        )}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Quick Learning & Architecture Card */}
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden flex flex-col justify-center bg-gradient-to-br from-purple-950/30 via-slate-900 to-slate-900 border-purple-900/40">
            <div className="w-10 h-10 rounded-xl bg-purple-900/40 border border-purple-700/50 flex items-center justify-center text-purple-300 mb-4">
              <Sparkles size={20} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Modern Best Practices</h3>
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              Always adopting modern paradigms including automated testing, component reusability, semantic HTML, responsive container queries, and security best practices.
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-purple-300 font-medium">
              <span className="px-2.5 py-1 rounded-md bg-purple-900/40 border border-purple-800/50">Agile / Scrum</span>
              <span className="px-2.5 py-1 rounded-md bg-purple-900/40 border border-purple-800/50">CI / CD</span>
              <span className="px-2.5 py-1 rounded-md bg-purple-900/40 border border-purple-800/50">REST Standards</span>
              <span className="px-2.5 py-1 rounded-md bg-purple-900/40 border border-purple-800/50">Clean Code</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
