import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { sound } from '../utils/audio';

const AudioControllerPill = () => {
  const [isSoundOn, setIsSoundOn] = useState(sound.isEnabled());

  useEffect(() => {
    // Synchronize with external changes (e.g. terminal 'sound on/off' or navbar drawer)
    const unsubscribe = sound.subscribe((enabled) => {
      setIsSoundOn(enabled);
    });
    return () => unsubscribe();
  }, []);

  const handleToggle = () => {
    const newState = sound.toggle();
    setIsSoundOn(newState);
  };

  return (
    <aside
      aria-label="Tactile Audio Controls"
      className="fixed bottom-4 right-4 z-40"
    >
      <button
        onClick={handleToggle}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border shadow-2xl backdrop-blur-xl text-xs transition-all duration-300 hover:scale-105 active:scale-95 group select-none ${
          isSoundOn
            ? 'bg-slate-950/95 border-purple-500/50 text-purple-300 shadow-purple-600/20 hover:border-purple-400'
            : 'bg-slate-950/90 hover:bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
        }`}
        title={isSoundOn ? 'Mute tactile UI sound FX' : 'Enable tactile audio micro-delights (Clicks, tabs, terminal)'}
        aria-label={isSoundOn ? 'Mute sound effects' : 'Enable sound effects'}
      >
        {isSoundOn ? (
          <>
            <Volume2 size={13} className="text-purple-400 shrink-0 animate-pulse" />
            <span className="font-mono text-[11px] font-semibold text-purple-200 tracking-tight">
              Sound ON
            </span>
            {/* Animated Micro Equalizer Bars */}
            <span className="flex items-end gap-[2.5px] h-3.5 w-3.5 pb-[1px] ml-0.5" aria-hidden="true">
              <span className="w-[2px] bg-purple-400 rounded-full animate-eq-1 inline-block"></span>
              <span className="w-[2px] bg-cyan-400 rounded-full animate-eq-2 inline-block"></span>
              <span className="w-[2px] bg-indigo-400 rounded-full animate-eq-3 inline-block"></span>
            </span>
          </>
        ) : (
          <>
            <VolumeX size={13} className="text-slate-500 group-hover:text-slate-300 shrink-0" />
            <span className="font-mono text-[11px] text-slate-400 group-hover:text-slate-200 tracking-tight">
              Sound OFF
            </span>
          </>
        )}
      </button>
    </aside>
  );
};

export default AudioControllerPill;
