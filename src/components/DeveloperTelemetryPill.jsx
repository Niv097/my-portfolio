import React, { useState, useEffect, useRef } from 'react';
import { Cpu, Activity, Award, CheckCircle, X, Terminal, ShieldCheck, Zap, RotateCcw } from 'lucide-react';
import { sound } from '../utils/audio';

const DeveloperTelemetryPill = ({ onTriggerReboot }) => {
  const [fps, setFps] = useState(60);
  const [modalOpen, setModalOpen] = useState(false);
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());

  useEffect(() => {
    let animId;
    const calcFps = (time) => {
      frameCount.current++;
      if (time - lastTime.current >= 1000) {
        setFps(Math.round((frameCount.current * 1000) / (time - lastTime.current)));
        frameCount.current = 0;
        lastTime.current = time;
      }
      animId = requestAnimationFrame(calcFps);
    };

    animId = requestAnimationFrame(calcFps);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleToggle = () => {
    sound.playPop(modalOpen ? 450 : 750);
    setModalOpen((prev) => !prev);
  };

  return (
    <>
      {/* Floating Telemetry Pill */}
      <aside aria-label="System Telemetry" className="fixed bottom-4 left-4 z-40 hidden md:block">
        <button
          onClick={handleToggle}
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-950/90 hover:bg-slate-900 border border-slate-800/90 hover:border-purple-500/50 shadow-xl shadow-black/50 backdrop-blur-xl text-xs transition-all hover:scale-105 active:scale-95 group"
          title="Click to view Developer System Telemetry & Architecture Specs"
        >
          {/* Active Ping Indicator */}
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>

          <span className="font-mono text-[11px] text-emerald-300 font-bold">
            {fps} FPS
          </span>

          <span className="text-slate-600">•</span>

          <span className="font-mono text-[11px] text-slate-300 group-hover:text-purple-300 transition-colors">
            React 19 Fiber
          </span>

          <span className="text-slate-600">•</span>

          <span className="font-mono text-[10px] text-yellow-300/90 px-1.5 py-0.2 rounded bg-yellow-950/60 border border-yellow-800/40">
            2 Patents
          </span>
        </button>
      </aside>

      {/* Developer Telemetry & Tech Specs Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-[#0A0E18] border border-slate-700/80 rounded-2xl shadow-2xl p-6 overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 mb-5">
              <div className="flex items-center gap-2">
                <Cpu size={18} className="text-purple-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Developer Telemetry &amp; System Specs
                </h3>
              </div>
              <button
                onClick={handleToggle}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 text-xs font-mono">
              {/* Runtime Stats */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400 text-[10px] uppercase">Client Rendering</div>
                  <div className="text-emerald-400 text-base font-bold flex items-center gap-1.5 mt-0.5">
                    <Activity size={14} /> {fps} FPS Smooth
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400 text-[10px] uppercase">Core Engine</div>
                  <div className="text-purple-300 text-base font-bold flex items-center gap-1.5 mt-0.5">
                    <Zap size={14} /> React 19 + Vite 7
                  </div>
                </div>
              </div>

              {/* Verified Architecture Pillars */}
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <h4 className="text-[11px] font-bold text-slate-300 uppercase tracking-wide">
                  Verified Engineering Portfolio Highlights
                </h4>

                <div className="p-2.5 rounded-lg bg-slate-900/50 border border-slate-800 flex items-start gap-2">
                  <Award size={15} className="text-yellow-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold">2 Official IPR Indian Patents:</span>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Adaptable Bicycle Parking (#202521019340) &amp; Rain Protection System (#202521019339)
                    </p>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/50 border border-slate-800 flex items-start gap-2">
                  <ShieldCheck size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold">Mission-Critical i4C Workflows:</span>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Case management, Initiate Hold/Freeze, and fraud tracking at Lumien-India
                    </p>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/50 border border-slate-800 flex items-start gap-2">
                  <Terminal size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold">Model Context Protocol (MCP) &amp; n8n:</span>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Structured LLM tool-calling graphs and automated webhook pipelines
                    </p>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/50 border border-slate-800 flex items-start gap-2">
                  <CheckCircle size={15} className="text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold">Tactile Acoustic UI Synthesis:</span>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Pure Web Audio API procedural sound engine with 0 KB static audio downloads
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-slate-800 flex flex-wrap justify-between items-center gap-2 text-[11px] font-mono text-slate-500">
              <button
                onClick={() => {
                  setModalOpen(false);
                  if (onTriggerReboot) onTriggerReboot();
                }}
                className="px-2.5 py-1 rounded bg-yellow-950/70 border border-yellow-800/60 text-yellow-300 hover:bg-yellow-900/80 transition-colors flex items-center gap-1.5 font-sans text-xs font-semibold"
              >
                <RotateCcw size={12} className="text-yellow-400" />
                <span>Simulate Reboot OS</span>
              </button>
              <button
                onClick={handleToggle}
                className="px-3 py-1 rounded bg-slate-800 text-slate-300 hover:text-white"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DeveloperTelemetryPill;
