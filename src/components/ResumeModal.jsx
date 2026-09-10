import React from 'react';
import { X, Printer, Phone, Mail, MapPin, Github, Linkedin, ExternalLink, Award, GraduationCap, Briefcase, Code2, Cpu } from 'lucide-react';
import { personalInfo, education, experiences, publications, projects, certifications } from '../data/portfolioData';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#0A0E1A] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-[#070A12] shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-sm sm:text-base">Official Curriculum Vitae</span>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/70 px-2 py-0.5 rounded border border-emerald-800/40">
              Verified 2026
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 transition-all"
            >
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-8 space-y-6 text-slate-200 font-sans text-xs sm:text-sm">
          {/* Resume Header */}
          <div className="border-b border-slate-800 pb-5 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">Niv Sapra</h1>
              <p className="text-purple-400 font-semibold text-sm sm:text-base mt-0.5">
                Full-Stack Developer &amp; AI Systems Engineer
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-400 mt-2 font-mono">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} className="text-purple-400" /> Botad, Gujarat
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Phone size={12} className="text-purple-400" /> 7777961310
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Mail size={12} className="text-purple-400" /> sapraniv.v@gmail.com
                </span>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-col gap-2 text-xs font-mono shrink-0">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-purple-300 underline"
              >
                <Linkedin size={13} className="text-blue-400" /> in/Niv-Sapra
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-purple-300 underline"
              >
                <Github size={13} className="text-slate-200" /> github.com/Niv097
              </a>
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-1.5 border-b border-slate-800 pb-1">
              <GraduationCap size={15} /> Education
            </h2>
            <div className="space-y-3.5">
              {education.map((edu, idx) => (
                <div key={idx} className="bg-slate-900/40 p-3 rounded-xl border border-slate-800/80">
                  <div className="flex justify-between items-start flex-wrap gap-1">
                    <div>
                      <h3 className="font-bold text-white text-sm">{edu.institution}</h3>
                      <p className="text-cyan-300 text-xs font-medium">{edu.degree}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs text-slate-400">{edu.period}</span>
                      <div className="text-[11px] font-bold text-emerald-400">{edu.score}</div>
                    </div>
                  </div>
                  {edu.highlights && (
                    <ul className="list-disc list-inside text-xs text-slate-400 space-y-0.5 mt-1.5">
                      {edu.highlights.map((h, hIdx) => (
                        <li key={hIdx}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Experience Section */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-3 flex items-center gap-1.5 border-b border-slate-800 pb-1">
              <Briefcase size={15} /> Professional Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp, idx) => (
                <div key={idx} className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-800/80">
                  <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                    <div>
                      <h3 className="font-bold text-white text-sm">
                        {exp.role} — <span className="text-purple-300 font-semibold">{exp.company}</span>
                      </h3>
                      <p className="text-slate-400 text-xs">{exp.location}</p>
                    </div>
                    <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                  </div>

                  <p className="text-xs text-slate-300 mb-2 leading-relaxed">{exp.description}</p>

                  {exp.achievements && (
                    <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                      {exp.achievements.map((item, aIdx) => (
                        <li key={aIdx} className="leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1 mt-2.5 pt-2 border-t border-slate-800/60">
                    {exp.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Publications & Patents Section */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5 border-b border-slate-800 pb-1">
              <Award size={15} /> Publications &amp; Patents (IPR Filed)
            </h2>
            <div className="space-y-3.5">
              {publications.map((pub, idx) => (
                <div key={idx} className="bg-yellow-950/20 p-3.5 rounded-xl border border-yellow-500/30">
                  <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                    <div>
                      <h3 className="font-bold text-white text-sm">{pub.title}</h3>
                      <p className="text-xs text-yellow-300 font-mono">
                        Inventors: {pub.inventors.join(', ')}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs text-yellow-400 font-bold">
                        App No: {pub.applicationNo}
                      </span>
                      <p className="text-[11px] text-slate-400">{pub.date}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1 mb-2">{pub.description}</p>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-0.5">
                    {pub.highlights.map((h, hIdx) => (
                      <li key={hIdx}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects Section */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-1.5 border-b border-slate-800 pb-1">
              <Code2 size={15} /> Featured Engineering Projects
            </h2>
            <div className="space-y-3.5">
              {projects.map((proj, idx) => (
                <div key={idx} className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-800/80">
                  <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                    <h3 className="font-bold text-white text-sm flex items-center gap-1.5">
                      <span>{proj.title}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/50">
                        {proj.badge}
                      </span>
                    </h3>
                    {proj.demo && proj.demo.startsWith('http') && !proj.demo.includes('github') && (
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1"
                      >
                        Live Demo <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 mb-2 leading-relaxed">{proj.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {proj.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies & Core Electronics */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-3 flex items-center gap-1.5 border-b border-slate-800 pb-1">
              <Cpu size={15} /> Technologies &amp; Core Electronics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                <strong className="text-white block mb-1">Programming Languages:</strong>
                <span className="text-slate-300">
                  C, C++, C#, Java, JavaScript, Python, SQL, HTML, CSS, Embedded C
                </span>
              </div>
              <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                <strong className="text-white block mb-1">Core Electronics &amp; Hardware:</strong>
                <span className="text-slate-300">
                  Circuit Design, Microcontrollers, Sensors, Actuators, PWM, UART, I2C, SPI, Power Electronics, Embedded Systems Integration
                </span>
              </div>
              <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                <strong className="text-white block mb-1">Frameworks &amp; AI Tools:</strong>
                <span className="text-slate-300">
                  .NET, Node.js, React.js, Next.js, Model Context Protocol (MCP), n8n, LLM Prompt Engineering, Webhooks
                </span>
              </div>
              <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                <strong className="text-white block mb-1">Databases &amp; Tooling:</strong>
                <span className="text-slate-300">
                  MongoDB, MySQL, Microsoft SQL Server, NoSQL, Git &amp; GitHub, REST APIs, Postman, VS Code, Microchip Studio, Arduino IDE, Figma
                </span>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5 border-b border-slate-800 pb-1">
              <Award size={15} /> Verified Certifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {certifications.map((cert, idx) => (
                <div key={idx} className="bg-slate-900/40 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-white">{cert.title}</h4>
                    <p className="text-slate-400">{cert.issuer} • {cert.date}</p>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/40">
                    {cert.credential}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-[#070A12] flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 font-mono hidden sm:inline">
            Press ESC or click outside to dismiss
          </span>
          <div className="flex gap-2.5 ml-auto">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              Close
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 shadow-md shadow-purple-600/30 transition-opacity"
            >
              <Printer size={14} />
              <span>Print Official PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
