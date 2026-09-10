import React, { useState } from 'react';
import { Briefcase, GraduationCap, Calendar, CheckCircle, Sparkles, Award, MapPin, ExternalLink, Lightbulb } from 'lucide-react';
import { experiences, education, publications } from '../data/portfolioData';
import { sound } from '../utils/audio';

const Experience = () => {
  const [activeTab, setActiveTab] = useState('experience'); // 'experience' | 'education' | 'patents'

  const handleTabChange = (tab) => {
    sound.playPop(550);
    setActiveTab(tab);
  };

  return (
    <section id="experience" className="py-24 relative z-10 border-t border-slate-900 bg-slate-950/40 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 border border-indigo-800/40 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles size={13} />
            <span>Career &amp; Research Hub</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Experience, Education &amp; Patents
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Proven software engineering track record, academic computer science foundations, and published patent innovations.
          </p>
        </div>

        {/* Segmented Filter Bar */}
        <div className="flex items-center justify-center mb-16">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl backdrop-blur-xl gap-1">
            <button
              onClick={() => handleTabChange('experience')}
              className={`flex items-center gap-2 px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'experience'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Briefcase size={15} />
              <span>Experience</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/10 font-mono">
                {experiences.length}
              </span>
            </button>

            <button
              onClick={() => handleTabChange('education')}
              className={`flex items-center gap-2 px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'education'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <GraduationCap size={15} />
              <span>Education</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/10 font-mono">
                {education.length}
              </span>
            </button>

            <button
              onClick={() => handleTabChange('patents')}
              className={`flex items-center gap-2 px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'patents'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Award size={15} className="text-yellow-400" />
              <span>Patents &amp; IPR</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-yellow-400/20 text-yellow-300 font-mono">
                {publications.length}
              </span>
            </button>
          </div>
        </div>

        {/* Tab 1: Work Experience Timeline */}
        {activeTab === 'experience' && (
          <div className="relative max-w-4xl mx-auto animate-in fade-in duration-300">
            {/* Vertical central guide line */}
            <div className="absolute left-6 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-purple-500 via-indigo-500 to-slate-800"></div>

            <div className="space-y-10">
              {experiences.map((item, index) => {
                const isEven = index % 2 === 0;

                return (
                  <div
                    key={index}
                    className={`relative flex flex-col sm:flex-row items-start ${
                      isEven ? 'sm:flex-row-reverse' : ''
                    } group`}
                  >
                    {/* Timeline Center Node */}
                    <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0B0F19] border-2 border-purple-500 flex items-center justify-center text-purple-400 shadow-md shadow-purple-500/30 z-20 group-hover:scale-110 group-hover:border-cyan-400 group-hover:text-cyan-400 transition-all duration-300">
                      <Briefcase size={15} />
                    </div>

                    {/* Card Container */}
                    <div
                      className={`ml-14 sm:ml-0 w-[calc(100%-3.75rem)] sm:w-[calc(50%-32px)] ${
                        isEven ? 'sm:pr-0' : 'sm:pl-0'
                      }`}
                    >
                      <div className="glass-card-interactive rounded-2xl p-6 sm:p-7 relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 opacity-60"></div>

                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-300 bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-purple-800/40">
                            <Calendar size={12} />
                            <span>{item.period}</span>
                          </span>
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-950/70 text-emerald-300 border border-emerald-800/40">
                            {item.type}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-0.5">{item.role}</h3>
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-3">
                          <span className="text-purple-400 font-semibold">{item.company}</span>
                          <span className="text-slate-600">•</span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                            <MapPin size={11} /> {item.location}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                          {item.description}
                        </p>

                        {item.achievements && (
                          <div className="space-y-2 mb-5">
                            {item.achievements.map((point, pIdx) => (
                              <div key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                                <CheckCircle size={14} className="text-purple-400 shrink-0 mt-0.5" />
                                <span>{point}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/60">
                          {item.tech.map((t, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Education Timeline */}
        {activeTab === 'education' && (
          <div className="relative max-w-4xl mx-auto animate-in fade-in duration-300">
            <div className="absolute left-6 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-cyan-500 via-indigo-500 to-slate-800"></div>

            <div className="space-y-10">
              {education.map((item, index) => {
                const isEven = index % 2 === 0;

                return (
                  <div
                    key={index}
                    className={`relative flex flex-col sm:flex-row items-start ${
                      isEven ? 'sm:flex-row-reverse' : ''
                    } group`}
                  >
                    <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0B0F19] border-2 border-cyan-500 flex items-center justify-center text-cyan-400 shadow-md shadow-cyan-500/30 z-20 group-hover:scale-110 group-hover:border-purple-400 group-hover:text-purple-400 transition-all duration-300">
                      <GraduationCap size={16} />
                    </div>

                    <div
                      className={`ml-14 sm:ml-0 w-[calc(100%-3.75rem)] sm:w-[calc(50%-32px)] ${
                        isEven ? 'sm:pr-0' : 'sm:pl-0'
                      }`}
                    >
                      <div className="glass-card-interactive rounded-2xl p-6 sm:p-7 relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-60"></div>

                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 bg-cyan-950/60 px-2.5 py-0.5 rounded-full border border-cyan-800/40">
                            <Calendar size={12} />
                            <span>{item.period}</span>
                          </span>
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-700/50">
                            {item.score}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-0.5">{item.degree}</h3>
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-3">
                          <span className="text-cyan-400 font-semibold">{item.institution}</span>
                          <span className="text-slate-600">•</span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                            <MapPin size={11} /> {item.location}
                          </span>
                        </div>

                        {item.highlights && (
                          <div className="space-y-2 pt-2 border-t border-slate-800/60">
                            {item.highlights.map((h, hIdx) => (
                              <div key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                                <CheckCircle size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                                <span>{h}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: Patents & Inventions (IPR Filed) */}
        {activeTab === 'patents' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
            {publications.map((item, index) => (
              <div
                key={index}
                className="glass-card-interactive rounded-2xl p-6 sm:p-8 relative overflow-hidden border border-yellow-500/20 bg-gradient-to-br from-[#0e1322] via-[#0A0D15] to-[#141224]"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-amber-400 to-orange-500"></div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-yellow-950/70 border border-yellow-500/40 text-yellow-300">
                      <Award size={13} className="text-yellow-400" />
                      <span>{item.status}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-900 border border-slate-700 text-purple-300">
                      App No: {item.applicationNo}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                    <Calendar size={12} /> {item.date}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 flex items-center gap-2">
                  <Lightbulb size={20} className="text-yellow-400 shrink-0" />
                  <span>{item.title}</span>
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 mb-2 font-mono">
                  <strong className="text-slate-300">Inventors:</strong> {item.inventors.join(', ')}
                </p>

                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>

                <div className="space-y-2 mb-5 bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Key Patent Claims &amp; Innovations</h4>
                  {item.highlights.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle size={14} className="text-amber-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-medium px-2 py-0.5 rounded bg-yellow-950/40 border border-yellow-800/30 text-yellow-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400 font-mono">
                    Filed under Marwadi University Academic Mentorship
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
