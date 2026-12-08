import { useState } from 'react';

const slides = ['Sensor input', 'Gesture recognition', 'Projector command'];

export default function GesturePlayground() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [laserOn, setLaserOn] = useState(false);
  const [laserPosition, setLaserPosition] = useState(null);

  function moveSlide(direction) {
    setSlideIndex((index) => (index + direction + slides.length) % slides.length);
  }

  function movePointer(event) {
    if (!laserOn) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setLaserPosition({ left: event.clientX - bounds.left, top: event.clientY - bounds.top });
  }

  return (
    <section className="gesture-demo" aria-labelledby="gesture-title">
      <h3 id="gesture-title">Gesture simulator</h3>
      <div className="gesture-slide" data-zoomed={zoomed} onPointerMove={movePointer} onPointerLeave={() => setLaserPosition(null)}>
        <p aria-live="polite">{slides[slideIndex]}</p>
        {laserOn && laserPosition && <span className="laser-pointer" aria-hidden="true" style={laserPosition} />}
      </div>
      <div className="gesture-controls">
        <button type="button" className="button button-secondary" onClick={() => moveSlide(-1)}>Previous slide</button>
        <button type="button" className="button button-secondary" onClick={() => moveSlide(1)}>Next slide</button>
        <button type="button" className="button button-secondary" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>{zoomed ? 'Reset zoom' : 'Zoom in'}</button>
        <button type="button" className="button button-secondary" aria-pressed={laserOn} onClick={() => {
          setLaserPosition(null);
          setLaserOn(!laserOn);
        }}>{laserOn ? 'Turn laser off' : 'Turn laser on'}</button>
      </div>
    </section>
  );
}
