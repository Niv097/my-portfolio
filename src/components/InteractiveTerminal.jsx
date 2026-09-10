import React, { useState, useRef, useEffect } from 'react';
import { Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo, projects, skillCategories, education, experiences, publications, certifications } from '../data/portfolioData';
import { sound } from '../utils/audio';

const InteractiveTerminal = ({ onNavigate, onOpenResume, onSelectProject, onTriggerReboot }) => {
  const [inputVal, setInputVal] = useState('');
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([
    {
      type: 'system',
      content: 'NivOS Shell v2.6.0 [Interactive Developer CLI]\nType "help" or click any prompt pill below to execute commands.'
    }
  ]);

  const outputRef = useRef(null);
  const inputRef = useRef(null);
  const matrixCanvasRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  // Matrix falling digital rain effect
  useEffect(() => {
    if (!isMatrixActive) return;
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;

    const chars = '0101010101ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz<>{}[]=/*+~#';
    const fontSize = 13;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    const interval = setInterval(() => {
      ctx.fillStyle = 'rgba(7, 9, 14, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#10b981';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 45);

    return () => clearInterval(interval);
  }, [isMatrixActive]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    sound.playClick(650);

    const newEntries = [
      ...history,
      { type: 'user', content: `visitor@niv-system:~$ ${rawCmd}` }
    ];

    switch (cmd) {
      case 'help':
        newEntries.push({
          type: 'output',
          content: `Available Commands:
  • bio            - Summary of Niv's background & focus
  • experience     - 5 industry roles & internships
  • education      - Degree, universities, and CGPA
  • patents        - 2 official IPR filed patent innovations
  • skills         - Full-stack, AI/MCP, and hardware stack
  • projects       - Flagship projects & live deployments
  • certifications - Verified software engineering certificates
  • resume         - Open and print verified PDF resume
  • hire / contact - Phone, email & copy to clipboard
  • sound / audio  - Turn ON/OFF tactile sound FX (try: sound on, sound off)
  • reboot / boot  - Simulate Windows update & system reboot
  • matrix         - Toggle green Matrix digital rain mode
  • clear          - Clear the terminal screen`
        });
        break;

      case 'bio':
        newEntries.push({
          type: 'output',
          content: `NAME:     ${personalInfo.name}
ROLE:     ${personalInfo.title}
LOCATION: ${personalInfo.location}
PHONE:    ${personalInfo.phone}
EMAIL:    ${personalInfo.email}
STATUS:   ${personalInfo.status}

SUMMARY:
${personalInfo.bio.join('\n\n')}`
        });
        break;

      case 'education': {
        const eduList = education.map(
          (e) => `• ${e.degree}\n  ${e.institution} (${e.period}) — ${e.score}`
        );
        newEntries.push({
          type: 'output',
          content: `ACADEMIC FOUNDATION:\n\n` + eduList.join('\n\n')
        });
        break;
      }

      case 'patents':
      case 'ipr': {
        const patList = publications.map(
          (p) => `• [${p.status}] ${p.title}\n  Application No: ${p.applicationNo} (${p.date})\n  Inventors: ${p.inventors.join(', ')}\n  Focus: ${p.description}`
        );
        newEntries.push({
          type: 'output',
          color: 'text-amber-300',
          content: `OFFICIAL IPR FILED PATENTS:\n\n` + patList.join('\n\n')
        });
        break;
      }

      case 'certifications': {
        const certList = certifications.map(
          (c) => `• ${c.title} — ${c.issuer} (${c.date})`
        );
        newEntries.push({
          type: 'output',
          color: 'text-emerald-300',
          content: `VERIFIED CERTIFICATIONS:\n\n` + certList.join('\n')
        });
        break;
      }

      case 'skills': {
        const lines = skillCategories.map(
          (cat) => `[${cat.category.toUpperCase()}]\n` + cat.skills.map((s) => `  ✔ ${s.name} (${s.level})`).join('\n')
        );
        newEntries.push({
          type: 'output',
          content: lines.join('\n\n')
        });
        break;
      }

      case 'projects': {
        const list = projects.map(
          (p, i) => `${i + 1}. [${p.badge}] ${p.title}\n   Tech: ${p.tech.join(', ')}\n   Link: ${p.demo || p.github}`
        );
        newEntries.push({
          type: 'output',
          content: `FLAGSHIP PROJECTS:\n\n` + list.join('\n\n')
        });
        break;
      }

      case 'experience': {
        const expList = experiences.map(
          (e) => `• ${e.role} @ ${e.company} (${e.period} • ${e.location})\n  - ${e.description}\n  - Tech: ${e.tech.join(', ')}`
        );
        newEntries.push({
          type: 'output',
          content: `CAREER & INDUSTRY EXPERIENCE (5 Roles):\n\n` + expList.join('\n\n')
        });
        break;
      }

      case 'about':
        if (onNavigate) onNavigate('about');
        newEntries.push({
          type: 'output',
          content: '✔ Navigated to About section.'
        });
        break;

      case 'demo':
      case 'casestudy':
        if (onSelectProject) onSelectProject(projects[1]);
        newEntries.push({
          type: 'output',
          content: '✔ Opened interactive Case Study & Gesture Simulator for Gesture Control Project.'
        });
        break;

      case 'resume':
        onOpenResume();
        newEntries.push({
          type: 'output',
          content: '✔ Opened interactive Resume & PDF print preview.'
        });
        break;

      case 'hire':
      case 'contact':
        navigator.clipboard.writeText(personalInfo.email);
        setCopied(true);
        sound.playSuccess();
        try {
          confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
        } catch {
          // ignore
        }
        setTimeout(() => setCopied(false), 3000);
        newEntries.push({
          type: 'output',
          color: 'text-emerald-400',
          content: `✔ Email address [${personalInfo.email}] copied to your clipboard!
Phone:    ${personalInfo.phone}
Location: ${personalInfo.location}
GitHub:   ${personalInfo.github}
LinkedIn: ${personalInfo.linkedin}
Feel free to reach out directly anytime.`
        });
        break;

      case 'matrix':
        setIsMatrixActive((prev) => !prev);
        sound.playPop(800);
        newEntries.push({
          type: 'output',
          color: 'text-emerald-400',
          content: isMatrixActive ? 'Matrix digital rain mode deactivated.' : 'Matrix digital rain protocol activated.'
        });
        break;

      case 'sudo':
        newEntries.push({
          type: 'output',
          content: 'Access granted: Visitor has elevated privileges. Welcome, friend.'
        });
        break;

      case 'sound':
      case 'audio': {
        const isNowEnabled = sound.toggle();
        newEntries.push({
          type: 'output',
          color: isNowEnabled ? 'text-emerald-400' : 'text-slate-400',
          content: isNowEnabled
            ? '✔ Sound FX ENABLED. Tactile audio micro-delights active on clicks, keys, and tabs.'
            : '✖ Sound FX MUTED.'
        });
        break;
      }

      case 'sound on':
      case 'audio on':
      case 'unmute': {
        sound.enable();
        newEntries.push({
          type: 'output',
          color: 'text-emerald-400',
          content: '✔ Sound FX ENABLED. Tactile audio micro-delights active on clicks, keys, and tabs.'
        });
        break;
      }

      case 'sound off':
      case 'audio off':
      case 'mute': {
        sound.disable();
        newEntries.push({
          type: 'output',
          color: 'text-slate-400',
          content: '✖ Sound FX MUTED.'
        });
        break;
      }

      case 'reboot':
      case 'restart':
      case 'boot':
        if (onTriggerReboot) {
          onTriggerReboot();
        }
        newEntries.push({
          type: 'output',
          color: 'text-purple-300',
          content: '✔ Initiating NivOS system shutdown & Windows update sequence...'
        });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case '':
        break;

      default:
        newEntries.push({
          type: 'error',
          content: `Command not found: "${rawCmd}". Type "help" for a list of valid commands.`
        });
        break;
    }

    setHistory(newEntries);
    setInputVal('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    executeCommand(inputVal);
  };

  const handleInputFocus = () => {
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;
    requestAnimationFrame(() => {
      if (window.scrollY !== scrollY || window.scrollX !== scrollX) {
        window.scrollTo({ top: scrollY, left: scrollX, behavior: 'instant' });
      }
    });
  };

  const handleContainerClick = (e) => {
    if (e.target.closest('button') || e.target.closest('a')) return;
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      onClick={handleContainerClick}
      className="relative w-full max-w-3xl mx-auto rounded-2xl overflow-hidden border border-slate-700/80 bg-[#0A0D15]/95 shadow-2xl backdrop-blur-xl cursor-text"
    >
      {/* Matrix Canvas Layer (if active) */}
      {isMatrixActive && (
        <canvas
          ref={matrixCanvasRef}
          className="absolute inset-0 pointer-events-none opacity-40 z-0"
        />
      )}

      {/* Terminal Window Header */}
      <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-[#07090F] cursor-default">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 border border-red-400/40 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-400/40 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80 border border-green-400/40 inline-block"></span>
          </div>
          <span className="text-xs font-mono text-slate-400 ml-2 hidden sm:inline">
            visitor@niv-system:~ (bash)
          </span>
        </div>

        <div className="flex items-center gap-2">
          {copied && (
            <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
              <Check size={12} /> Copied!
            </span>
          )}
          <button
            onClick={() => executeCommand('matrix')}
            className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${
              isMatrixActive
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            Matrix Mode: {isMatrixActive ? 'ON' : 'OFF'}
          </button>
          <button
            onClick={() => executeCommand('clear')}
            className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 hover:text-white"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Terminal Output Area */}
      <div
        ref={outputRef}
        className="relative z-10 h-56 sm:h-72 md:h-80 overflow-y-auto p-3 sm:p-4 font-mono text-xs text-slate-300 space-y-2.5 selection:bg-purple-500/40"
      >
        {history.map((entry, idx) => {
          if (entry.type === 'system') {
            return (
              <div key={idx} className="text-purple-300 whitespace-pre-wrap leading-relaxed opacity-90">
                {entry.content}
              </div>
            );
          }
          if (entry.type === 'user') {
            return (
              <div key={idx} className="text-white font-semibold flex items-center gap-1.5">
                <span className="text-purple-400">&gt;</span>
                <span>{entry.content}</span>
              </div>
            );
          }
          if (entry.type === 'error') {
            return (
              <div key={idx} className="text-rose-400 whitespace-pre-wrap">
                {entry.content}
              </div>
            );
          }
          return (
            <div
              key={idx}
              className={`whitespace-pre-wrap leading-relaxed ${
                entry.color || 'text-slate-300'
              }`}
            >
              {entry.content}
            </div>
          );
        })}
      </div>

      {/* Terminal Input Form */}
      <div className="relative z-10 px-3 sm:px-4 py-2.5 sm:py-3 border-t border-slate-800 bg-[#07090F] cursor-default">
        <form onSubmit={handleSubmit} className="flex items-center gap-1.5 sm:gap-2 font-mono text-xs">
          <span className="text-emerald-400 font-bold shrink-0">
            <span className="hidden sm:inline">visitor@niv:~$</span>
            <span className="sm:hidden">&gt;</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onFocus={handleInputFocus}
            onMouseDown={(e) => {
              if (document.activeElement !== e.currentTarget) {
                e.preventDefault();
                e.currentTarget.focus({ preventScroll: true });
              }
            }}
            placeholder="Type 'help', 'skills', 'hire', 'matrix'..."
            className="w-full bg-transparent text-white placeholder-slate-600 focus:outline-none"
          />
          <button
            type="submit"
            className="px-2.5 py-1 rounded bg-purple-600/30 text-purple-300 hover:bg-purple-600/50 border border-purple-500/40 text-[11px] shrink-0"
          >
            Enter ↵
          </button>
        </form>

        {/* Quick-Prompt Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2.5 mt-2 border-t border-slate-900">
          <span className="text-[10px] uppercase font-mono text-slate-500 mr-1">Quick Run:</span>
          {['skills', 'projects', 'experience', 'education', 'patents', 'hire', 'sound', 'reboot', 'matrix', 'clear'].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-900 hover:bg-slate-800 text-purple-300 border border-slate-800 hover:border-purple-500/40 transition-colors"
            >
              &gt; {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InteractiveTerminal;
