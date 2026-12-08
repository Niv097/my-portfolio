import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [state, setState] = useState({ visible: false, mode: 'dot', label: '' });

  useEffect(() => {
    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = e.target.closest('[data-cursor], a, button, summary');
      const next = el?.dataset?.cursor
        ? { visible: true, mode: 'lab', label: el.dataset.cursor }
        : el
          ? { visible: true, mode: 'link', label: '' }
          : { visible: true, mode: 'dot', label: '' };
      setState((prev) =>
        prev.visible === next.visible && prev.mode === next.mode && prev.label === next.label
          ? prev
          : next
      );
    };

    const onLeave = () => setState((prev) => ({ ...prev, visible: false }));

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const cls = [
    'cur',
    state.visible ? 'vis' : '',
    state.mode === 'link' ? 'link' : '',
    state.mode === 'lab' ? 'lab' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={cursorRef} className={cls} aria-hidden="true">
      <span className="cur-text">{state.label}</span>
    </div>
  );
}
