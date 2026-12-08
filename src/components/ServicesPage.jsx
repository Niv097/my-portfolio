import { useEffect, useRef, useState } from 'react';
import { capabilities, faqs, platformCounts } from '../data/siteData';
import DeviceMockup from './DeviceMockups';
import SlideArrow from './SlideArrow';

export default function ServicesPage({ navigate, hash }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const articleRefs = useRef([]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [hash]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.idx);
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: 0.1 }
    );

    articleRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const current = capabilities[activeIdx] || capabilities[0];

  const scrollToService = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="sub-page-top">
      <div className="wrap">
        <div className="wx-head" data-rv>
          <h1 className="sec-title" style={{ fontSize: 'clamp(46px, 6.2vw, 88px)' }}>
            Five capabilities, one engineer<span>.</span>
          </h1>
          <div>
            <p style={{ fontSize: '16px', lineHeight: 1.65, color: 'var(--ink-2)', marginBottom: '20px' }}>
              Design, architecture, full-stack code, AI orchestration, and embedded systems. The person on the first call is the person shipping the build.
            </p>
            <button
              type="button"
              className="btn acc"
              onClick={() => navigate('/contact')}
            >
              <span>Hire Niv</span>
              <span className="btn-circle">
                <SlideArrow size={15} />
              </span>
            </button>
          </div>
        </div>

        {/* 5-Column Anchor Bar */}
        <div className="sv-anchor-bar" data-rv>
          {capabilities.map((cap) => (
            <button
              key={cap.id}
              type="button"
              className="sv-anchor"
              onClick={() => scrollToService(cap.id)}
            >
              <span className="mono tn" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>
                {cap.number}
              </span>
              <strong>{cap.title}</strong>
              <span>{cap.timing}</span>
            </button>
          ))}
        </div>

        {/* Scroll-Synced Split Showcase */}
        <div className="sv-split">
          <aside className="sv-media">
            <div>
              <div className="sv-rail" aria-hidden="true">
                {capabilities.map((c, idx) => (
                  <span key={c.id} className={idx <= activeIdx ? 'on' : ''} />
                ))}
              </div>
              <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="tag-pill">{current.projectTag}</span>
                <span className="mono tn" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>
                  {current.timing}
                </span>
              </div>
            </div>

            <div key={current.id} style={{ animation: 'route-rise 0.35s var(--ease) both' }}>
              <DeviceMockup type={current.mockupType} />
            </div>

            <div style={{ fontSize: '13.5px', lineHeight: 1.55, color: 'var(--ink-2)' }}>
              {current.shortDesc}
            </div>
          </aside>

          <div>
            {capabilities.map((cap, idx) => (
              <article
                key={cap.id}
                id={cap.id}
                data-idx={idx}
                ref={(el) => {
                  articleRefs.current[idx] = el;
                }}
                className="sv-b"
              >
                <span className="mono tn" style={{ fontSize: '12px', color: 'var(--acc-deep)' }}>
                  {cap.number} / 0{capabilities.length}
                </span>
                <h2>{cap.title}</h2>
                <p style={{ marginTop: '12px', fontSize: '15.5px', lineHeight: 1.65, color: 'var(--ink-2)' }}>
                  {cap.longDesc}
                </p>

                <div className="sv-meta-grid">
                  <div>
                    <div className="mono" style={{ fontSize: '10px', color: 'var(--mute)' }}>TIMING</div>
                    <div style={{ fontSize: '13.5px', fontWeight: 600, marginTop: '4px' }}>{cap.timing}</div>
                  </div>
                  <div>
                    <div className="mono" style={{ fontSize: '10px', color: 'var(--mute)' }}>BUILT ON</div>
                    <div style={{ fontSize: '13.5px', fontWeight: 600, marginTop: '4px' }}>{cap.builtOn}</div>
                  </div>
                </div>

                <ul className="sv-deliv">
                  {cap.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>

                <div style={{ marginTop: '22px' }}>
                  <button
                    type="button"
                    className="btn white"
                    onClick={() => navigate(`/contact?service=${encodeURIComponent(cap.title)}`)}
                  >
                    <span>Ask about {cap.title}</span>
                    <span className="btn-circle">
                      <SlideArrow size={15} />
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Stack Capabilities Strip */}
        <div style={{ padding: '48px 0', borderTop: '1px solid var(--rule)' }} data-rv>
          <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', letterSpacing: '-0.04em' }}>
            Tools &amp; platforms I ship with
          </h2>
          <div className="plat-pills">
            {platformCounts.map((p) => (
              <button
                key={p.name}
                type="button"
                className="plat-pill"
                onClick={() => navigate(`/works?filter=${encodeURIComponent(p.filter)}`)}
              >
                <span>{p.name}</span>
                <span className="cnt tn">{p.count} shipped</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quote & Inline Q&A */}
        <div className="cl-t" style={{ marginBottom: '80px' }} data-rv>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', flexWrap: 'wrap' }}>
            <div>
              <h2>
                Clear scope, <em>agreed up front.</em>
              </h2>
              <p style={{ marginTop: '12px', color: 'var(--ink-2)', maxWidth: '520px', lineHeight: 1.6 }}>
                Whether you’re hiring for a software engineering team or scoping a custom AI / web build, you’ll get direct answers and clean execution.
              </p>
            </div>
            <button
              type="button"
              className="btn ink"
              onClick={() => navigate('/contact')}
            >
              <span>Hire Niv</span>
              <span className="btn-circle">
                <SlideArrow size={15} />
              </span>
            </button>
          </div>

          <div className="intro-cols" style={{ marginTop: '32px' }}>
            {faqs.slice(0, 3).map((f) => (
              <div className="intro-col" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
