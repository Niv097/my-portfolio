import React, { useState, useRef, useEffect } from 'react';
import { Hand, Eye, Play, Sparkles, ChevronRight, ChevronLeft, ZoomIn, Target, RefreshCw } from 'lucide-react';

const slides = [
  {
    title: "AI-Driven Human-Computer Interaction",
    subtitle: "Real-Time 3D Hand Landmark Tracking",
    tag: "Computer Vision",
    bg: "from-purple-950/60 to-slate-900"
  },
  {
    title: "Zero-Hardware Friction Presentation",
    subtitle: "60 FPS Neural Inference over WebSockets",
    tag: "System Architecture",
    bg: "from-indigo-950/60 to-slate-900"
  },
  {
    title: "Low-Latency OS Event Dispatching",
    subtitle: "Sub-14ms Response Time with Dynamic Damping",
    tag: "Performance Tuning",
    bg: "from-cyan-950/60 to-slate-900"
  }
];

const GesturePlayground = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeGesture, setActiveGesture] = useState('Open Palm');
  const [laserPos, setLaserPos] = useState({ x: 50, y: 50 });
  const [isLaserActive, setIsLaserActive] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [fps, setFps] = useState('60.1');
  const [gestureFeedback, setGestureFeedback] = useState('System Calibrated • Ready');

  const containerRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setFps((59.7 + Math.random() * 0.7).toFixed(1));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  // Trigger gesture action
  const triggerGesture = (gestureName) => {
    setActiveGesture(gestureName);

    if (gestureName === 'Swipe Left') {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setGestureFeedback('Gesture Recognized: [Swipe Left] &rarr; Next Slide');
      setIsLaserActive(false);
    } else if (gestureName === 'Swipe Right') {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setGestureFeedback('Gesture Recognized: [Swipe Right] &rarr; Previous Slide');
      setIsLaserActive(false);
    } else if (gestureName === 'Pinch / Zoom') {
      setIsZoomed((prev) => !prev);
      setGestureFeedback(isZoomed ? 'Gesture Recognized: [Unpinch] &rarr; Reset Zoom' : 'Gesture Recognized: [Pinch] &rarr; Zoom Active');
      setIsLaserActive(false);
    } else if (gestureName === 'Laser Pointer') {
      setIsLaserActive(true);
      setGestureFeedback('Gesture Recognized: [Index Finger Point] &rarr; Virtual Laser On');
    } else {
      setIsLaserActive(false);
      setGestureFeedback('Gesture Recognized: [Open Palm] &rarr; Standby');
    }
  };

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLaserPos({ x, y });
  };

  return (
    <div className="rounded-2xl border border-purple-500/30 bg-slate-950/80 p-5 sm:p-6 overflow-hidden">
      {/* Playground Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-purple-950/80 border border-purple-700/50 flex items-center justify-center text-purple-300">
            <Hand size={18} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <span>Interactive Gesture Simulation</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Live Prototype
              </span>
            </h4>
            <p className="text-[11px] text-slate-400">Click a gesture below to test real-time slide responses</p>
          </div>
        </div>

        {/* Telemetry Bar */}
        <div className="flex items-center gap-3 text-[11px] font-mono bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>{fps} FPS</span>
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-purple-300">21 Keypoints</span>
          <span className="text-slate-600">|</span>
          <span className="text-cyan-300">Conf: 99.2%</span>
        </div>
      </div>

      {/* Simulated Presentation Screen */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className={`relative h-64 sm:h-72 w-full rounded-xl overflow-hidden bg-gradient-to-br ${slides[currentSlide].bg} border border-slate-800 p-6 flex flex-col justify-between transition-all duration-500 cursor-crosshair ${
          isZoomed ? 'scale-[1.03] ring-2 ring-purple-500/50' : ''
        }`}
      >
        {/* Virtual Laser Pointer Dot */}
        {isLaserActive && (
          <div
            className="pointer-events-none absolute z-30 transition-all duration-75"
            style={{
              left: `${laserPos.x}%`,
              top: `${laserPos.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="w-3.5 h-3.5 rounded-full bg-red-500 shadow-[0_0_12px_4px_rgba(239,68,68,0.9)] animate-pulse"></div>
            <div className="absolute -inset-2 rounded-full border border-red-400/40 animate-ping"></div>
          </div>
        )}

        {/* Top Screen Tag */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-black/40 text-purple-300 border border-white/10 backdrop-blur-md">
            Slide {currentSlide + 1} of {slides.length} — {slides[currentSlide].tag}
          </span>
          <div className="flex gap-1">
            {slides.map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentSlide ? 'bg-purple-400 w-5' : 'bg-slate-700'
                }`}
              ></span>
            ))}
          </div>
        </div>

        {/* Slide Main Content */}
        <div className="my-auto text-center space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {slides[currentSlide].title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            {slides[currentSlide].subtitle}
          </p>
        </div>

        {/* Live Feedback Footer */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/10 font-mono">
          <div className="flex items-center gap-1.5 text-emerald-400 truncate">
            <Sparkles size={12} />
            <span dangerouslySetInnerHTML={{ __html: gestureFeedback }}></span>
          </div>
          <span className="text-slate-500 shrink-0">Move mouse to aim laser</span>
        </div>
      </div>

      {/* Gesture Controls Buttons */}
      <div className="mt-4 pt-3 border-t border-slate-800/80">
        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
          Simulate Hand Gestures:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            onClick={() => triggerGesture('Swipe Left')}
            className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
              activeGesture === 'Swipe Left'
                ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-600/30'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
            }`}
          >
            <span>👈 Swipe Left</span>
            <ChevronRight size={14} />
          </button>

          <button
            onClick={() => triggerGesture('Swipe Right')}
            className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
              activeGesture === 'Swipe Right'
                ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-600/30'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
            }`}
          >
            <ChevronLeft size={14} />
            <span>Swipe Right 👉</span>
          </button>

          <button
            onClick={() => triggerGesture('Laser Pointer')}
            className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
              activeGesture === 'Laser Pointer'
                ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-600/30'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
            }`}
          >
            <Target size={14} className="text-red-400" />
            <span>Laser Pointer</span>
          </button>

          <button
            onClick={() => triggerGesture('Pinch / Zoom')}
            className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
              activeGesture === 'Pinch / Zoom'
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
            }`}
          >
            <ZoomIn size={14} className="text-cyan-400" />
            <span>Pinch to Zoom</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GesturePlayground;
