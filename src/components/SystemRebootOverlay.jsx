import React, { useState, useEffect } from 'react';
import { sound } from '../utils/audio';

const REBOOT_LOGS = [
  'Verifying system integrity...',
  'Applying NivOS Kernel v2.6.0 updates...',
  'Mounting Patent Drivers #202521019340 & #202521019339... [OK]',
  'Starting i4C Case Workflow engine... [OK]',
  'Calibrating Raspberry Pi 3 Gesture Telemetry... [OK]',
  'Connecting Next.js Biometric Face Punch sync... [OK]',
  'Finalizing system reboot...'
];

const SystemRebootOverlay = ({ isOpen, onComplete }) => {
  const [phase, setPhase] = useState('blackout'); // 'blackout' | 'updating' | 'restarting'
  const [progress, setProgress] = useState(12);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setPhase('blackout');
      setProgress(12);
      setLogIndex(0);
      return;
    }

    // Play power down sound
    sound.playPowerDown();

    // Lock scroll during reboot
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Step 1: Blackout for 700ms, then show Windows Update screen
    const blackoutTimer = setTimeout(() => {
      setPhase('updating');
    }, 700);

    // Step 2: Increment progress percentage smoothly
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        const jump = Math.floor(Math.random() * 14) + 6;
        return Math.min(100, prev + jump);
      });
    }, 450);

    // Step 3: Cycle technical log steps
    const logInterval = setInterval(() => {
      setLogIndex((prev) => (prev < REBOOT_LOGS.length - 1 ? prev + 1 : prev));
    }, 550);

    // Step 4: Switch to "Restarting..." at 3.6s
    const restartingTimer = setTimeout(() => {
      setPhase('restarting');
    }, 3600);

    // Step 5: Complete reboot at 4.5s
    const completeTimer = setTimeout(() => {
      sound.playStartupChime();
      document.body.style.overflow = prevOverflow;
      if (onComplete) onComplete();
    }, 4500);

    // ESC key to skip
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        document.body.style.overflow = prevOverflow;
        sound.playStartupChime();
        if (onComplete) onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(blackoutTimer);
      clearInterval(progressInterval);
      clearInterval(logInterval);
      clearTimeout(restartingTimer);
      clearTimeout(completeTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="System Update Simulation"
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center select-none bg-black text-white font-sans transition-opacity duration-300"
    >
      {phase === 'blackout' ? (
        /* Pitch black power-down screen */
        <div className="w-full h-full bg-black flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-white/20 animate-ping"></span>
        </div>
      ) : (
        /* Windows Update & Boot Screen */
        <div className="flex flex-col items-center justify-center text-center px-4 max-w-lg animate-in fade-in duration-300">
          {/* Windows 11 Rotating Dots Spinner */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 mb-8 sm:mb-10">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="absolute inset-0 flex items-start justify-center animate-spin"
                style={{
                  animationDuration: '2.4s',
                  animationDelay: `${i * 0.15}s`,
                  animationTimingFunction: 'cubic-bezier(0.5, 0.1, 0.4, 0.9)',
                  animationIterationCount: 'infinite'
                }}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-white shadow-sm shadow-white"></span>
              </span>
            ))}
          </div>

          {phase === 'updating' ? (
            <>
              {/* Windows Update Title */}
              <h2 className="text-2xl sm:text-3xl font-light text-white mb-3 tracking-normal">
                Working on updates <span className="font-normal">{progress}%</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 font-light mb-2">
                Don't turn off your PC. This might take a few moments.
              </p>

              <p className="text-xs sm:text-sm text-slate-400 font-light mb-8">
                Your device will restart and load the portfolio shortly.
              </p>

              {/* Technical Kernel Log output */}
              <div className="w-full max-w-sm p-3 rounded-lg bg-slate-950/80 border border-slate-800/80 text-left font-mono text-[11px] text-emerald-400/90 shadow-inner">
                <div className="text-slate-500 text-[10px] uppercase mb-1">NivOS Subsystem Daemon:</div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="truncate">{REBOOT_LOGS[logIndex]}</span>
                </div>
              </div>
            </>
          ) : (
            /* Restarting Phase */
            <div className="animate-in fade-in zoom-in-95 duration-200">
              <h2 className="text-2xl sm:text-3xl font-light text-white mb-2">
                Restarting...
              </h2>
              <p className="text-xs text-slate-400 font-mono">
                Booting into Niv Sapra Portfolio v2.6.0
              </p>
            </div>
          )}

          {/* Escape Hint */}
          <div className="absolute bottom-6 text-[11px] font-mono text-slate-600">
            Press <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">ESC</kbd> to skip reboot
          </div>
        </div>
      )}
    </div>
  );
};

export default SystemRebootOverlay;
