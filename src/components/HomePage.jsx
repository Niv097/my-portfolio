import { useRef, useState } from 'react';
import {
  Award,
  Code2,
  Cpu,
  Database,
  Layers,
  Microchip,
} from 'lucide-react';
import {
  capabilities,
  caseStudies,
  education,
  experiences,
  faqs,
  personalInfo,
  platformCounts,
  principles,
  processBento,
  publications,
} from '../data/siteData';
import ClosingCTA from './ClosingCTA';
import DeviceMockup from './DeviceMockups';
import Hero from './Hero';
import SlideArrow from './SlideArrow';

const trailItems = [
  { tag: '01 · Full-Stack', title: 'Galaxy Prime Hostel', sub: 'Next.js & Face Punch' },
  { tag: '02 · AI Systems', title: 'MCP & n8n Server', sub: 'Deterministic Tool Calling' },
  { tag: '03 · Embedded', title: 'Gesture Projector', sub: 'Raspberry Pi 3 · <15ms' },
  { tag: '04 · Enterprise', title: 'i4C Cybercrime Flow', sub: 'Lumien-India Production' },
  { tag: '05 · IPR Patent', title: 'Smart Rain Protection', sub: 'App. No. 202521019339' },
  { tag: '06 · IPR Patent', title: 'Bike Parking Assist', sub: 'App. No. 202521019340' },
];

const iconMap = {
  layers: Layers,
  cpu: Cpu,
  chip: Microchip,
  database: Database,
  award: Award,
  code: Code2,
};

export default function HomePage({ navigate, onOpenResume, showToast }) {
  const [activeSvcIdx, setActiveSvcIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [trails, setTrails] = useState([]);
  const lastTrailRef = useRef({ x: 0, y: 0, time: 0, idx: 0 });
  const introRef = useRef(null);

  const featuredWorks = caseStudies.filter((c) => c.featured);
  const activeSvc = capabilities[activeSvcIdx] || capabilities[0];

  const handleIntroMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!introRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastTrailRef.current.x;
    const dy = e.clientY - lastTrailRef.current.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 110 || now - lastTrailRef.current.time < 130) return;

    const rect = introRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const item = trailItems[lastTrailRef.current.idx % trailItems.length];
    const id = `${now}-${lastTrailRef.current.idx}`;
    const rot = ((lastTrailRef.current.idx % 5) - 2) * 3.5;

    lastTrailRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: now,
      idx: lastTrailRef.current.idx + 1,
    };

    setTrails((prev) => [...prev.slice(-6), { id, x, y, rot, ...item }]);
    setTimeout(() => {
      setTrails((prev) => prev.filter((t) => t.id !== id));
    }, 1150);
  };

  return (
    <>
      {/* 1. Hero */}
      <Hero navigate={navigate} onOpenResume={onOpenResume} />

      {/* 2. Intro + Mouse Image Trail */}
      <section
        ref={introRef}
        className="intro"
        onPointerMove={handleIntroMove}
        aria-label="Introduction"
      >
        <div className="trail-layer" aria-hidden="true">
          {trails.map((t) => (
            <div
              key={t.id}
              className="trail-card"
              style={{ left: `${t.x}px`, top: `${t.y}px`, '--rot': `${t.rot}deg` }}
            >
              <div className="trail-card-tag">{t.tag}</div>
              <div className="trail-card-title">{t.title}</div>
              <div className="trail-card-sub">{t.sub}</div>
            </div>
          ))}
        </div>

        <div className="wrap intro-inner">
          <h2 className="stmt" data-rv>
            Great software is the first impression of most products.{' '}
            <span className="stmt-muted">I engineer it to be</span>{' '}
            <span className="stmt-gold">fast, reliable, and clear.</span>
          </h2>

          <div className="plat-pills" data-rv>
            {platformCounts.map((p) => {
              const Icon = iconMap[p.icon] || Code2;
              return (
                <button
                  key={p.name}
                  type="button"
                  className="plat-pill"
                  onClick={() => navigate(`/works?filter=${encodeURIComponent(p.filter)}`)}
                >
                  <Icon size={15} color="#966e1a" />
                  <span>{p.name}</span>
                  <span className="cnt tn">{p.count} shipped</span>
                </button>
              );
            })}
          </div>

          <div className="intro-cols" data-rv>
            <div className="intro-col">
              <h3>What I do</h3>
              <p>
                Full-stack web apps in React &amp; Next.js, AI tool pipelines with Model Context Protocol (MCP) &amp; n8n, enterprise REST APIs, and Raspberry Pi sensor hardware.
              </p>
            </div>
            <div className="intro-col">
              <h3>Where I’ve built</h3>
              <p>
                Production cybercrime case workflows at Lumien-India (i4C), AI pipelines at ARInspects (Tyler Technologies), .NET enterprise backends, and MERN client builds.
              </p>
            </div>
            <div className="intro-col">
              <h3>What you get</h3>
              <p>
                Clean, testable codebases, indexed database schemas, and end-to-end ownership from architecture to deployment.{' '}
                <button
                  type="button"
                  className="u-link"
                  onClick={() => navigate('/about')}
                >
                  About me
                </button>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Selected Works — Sticky Stacking Cards */}
      <section className="works" id="works" aria-labelledby="works-title">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <h2 className="sec-title" id="works-title">
                Selected work<span>.</span>
              </h2>
            </div>
            <button
              type="button"
              className="btn white"
              onClick={() => navigate('/works')}
            >
              <span>All {caseStudies.length} projects</span>
              <span className="btn-circle">
                <SlideArrow size={15} />
              </span>
            </button>
          </div>

          <div className="wk-stack">
            {featuredWorks.map((work, i) => (
              <button
                key={work.id}
                type="button"
                className={`wk-card tone-${work.tone}`}
                style={{ '--stack-i': i }}
                data-cursor="View"
                onClick={() => navigate(`/works/${work.id}`)}
              >
                <div className="wk-card-visual">
                  <DeviceMockup type={work.mockupType} />
                </div>

                <div className="wk-card-body">
                  <div>
                    <div className="wk-meta-top tn">
                      <span>{work.index} / 0{featuredWorks.length}</span>
                      <span>{work.sector}</span>
                    </div>
                    <h3>{work.title}</h3>
                    <div className="wk-sub-line">{work.subtitle}</div>
                    <p className="wk-desc">{work.summary}</p>
                  </div>

                  <div className="wk-right">
                    <div className="wk-tags">
                      {work.tech.slice(0, 4).map((t) => (
                        <span className="tag-pill" key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="wk-outcome">{work.outcome}</div>
                    <span className="u-link">
                      {work.hasPlayground ? 'Open case study & simulator' : 'View case study'}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="wk-footer-cta" data-rv>
            <div>
              <strong style={{ fontSize: '18px', letterSpacing: '-0.03em' }}>
                Want to browse every build, internship &amp; patent?
              </strong>
              <p style={{ fontSize: '13.5px', color: 'var(--mute)', marginTop: '4px' }}>
                Filter by Full-Stack, AI &amp; MCP, Enterprise, Embedded &amp; Patents — or switch to Index view.
              </p>
            </div>
            <button
              type="button"
              className="btn acc"
              onClick={() => navigate('/works')}
            >
              <span>Explore full archive ({caseStudies.length})</span>
              <span className="btn-circle">
                <SlideArrow size={15} />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Five Things I Do Well — Interactive Hover + Sticky Dock */}
      <section className="svc" id="services" aria-labelledby="svc-title">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <h2 className="sec-title" id="svc-title">
              Five things I do well<span>.</span>
            </h2>
            <p className="sec-sub">
              One engineer across architecture, frontend, AI orchestration, and hardware integration.
            </p>
          </div>

          <div className="ix-wrap">
            <div className="ix" data-rv>
              {capabilities.map((cap, idx) => (
                <button
                  key={cap.id}
                  type="button"
                  className={`ix-r ${activeSvcIdx === idx ? 'act' : ''}`}
                  onMouseEnter={() => setActiveSvcIdx(idx)}
                  onFocus={() => setActiveSvcIdx(idx)}
                  onClick={() => navigate(`/services#${cap.id}`)}
                >
                  <span className="ix-num tn">{cap.number}</span>
                  <span className="ix-title">{cap.title}</span>
                  <span className="ix-desc">{cap.shortDesc}</span>
                  <span className="ar">
                    <SlideArrow size={15} />
                  </span>
                </button>
              ))}
            </div>

            <aside className="dock" aria-label="Capability preview">
              <span className="dock-badge">{activeSvc.projectTag}</span>

              <div className="dock-preview" key={activeSvc.id}>
                <DeviceMockup type={activeSvc.mockupType} compact />
                <p style={{ marginTop: '14px', fontSize: '13px', lineHeight: 1.55, color: 'var(--ink-2)' }}>
                  {activeSvc.longDesc}
                </p>
              </div>

              <div className="dock-foot">
                <span>{activeSvc.timing}</span>
                <button
                  type="button"
                  className="u-link"
                  onClick={() => navigate(`/services#${activeSvc.id}`)}
                >
                  Inspect details
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. Process Bento Grid */}
      <section className="proc" aria-labelledby="proc-title">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <h2 className="sec-title" id="proc-title">
              How I build<span>.</span>
            </h2>
            <p className="sec-sub">
              Structured execution from first architecture note to verified production release.
            </p>
          </div>

          <div className="bento" data-rv>
            {/* Tile A */}
            <div className="bt bt-a">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="bt-step tn">{processBento[0].step}</span>
                <span className="tag-pill">Week 1</span>
              </div>
              <div className="bt-inset" style={{ marginTop: 'auto' }}>
                <h3>{processBento[0].title}</h3>
                <p>{processBento[0].body}</p>
              </div>
            </div>

            {/* Tile B */}
            <div className="bt bt-b">
              <div>
                <span className="bt-step tn">{processBento[1].step}</span>
                <h3>{processBento[1].title}</h3>
                <p>{processBento[1].body}</p>
                <ul className="bt-bullets">
                  {processBento[1].bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div className="wkb" aria-hidden="true">
                {Array.from({ length: processBento[1].totalBars }).map((_, idx) => (
                  <span key={idx} className={idx < processBento[1].activeBars ? 'on' : ''} />
                ))}
              </div>
            </div>

            {/* Tile C */}
            <div className="bt bt-c">
              <span className="bt-step tn">Typical sprint</span>
              <div className="bt-big-num">{processBento[2].metric}</div>
              <div>
                <div style={{ fontFamily: 'var(--fm)', fontSize: '11px', textTransform: 'uppercase' }}>
                  {processBento[2].unit}
                </div>
                <p style={{ marginTop: '4px' }}>{processBento[2].body}</p>
              </div>
            </div>

            {/* Tile D */}
            <div className="bt bt-d">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ maxWidth: '420px' }}>
                  <span className="bt-step tn">{processBento[3].step}</span>
                  <h3>{processBento[3].title}</h3>
                  <p>{processBento[3].body}</p>
                </div>
                <div className="bt-inset" style={{ background: 'var(--paper-2)', minWidth: '220px' }}>
                  <div className="mono" style={{ fontSize: '10.5px', color: 'var(--acc-deep)' }}>
                    VERIFICATION CHECKLIST
                  </div>
                  <div style={{ marginTop: '6px', fontSize: '12.5px', fontWeight: 600 }}>
                    Schema guards · Sub-second SQL · Live device test
                  </div>
                </div>
              </div>
            </div>

            {/* Tile E */}
            <div className="bt bt-e">
              <div>
                <span className="bt-step tn">{processBento[4].step}</span>
                <h3>{processBento[4].title}</h3>
                <p style={{ maxWidth: '520px' }}>{processBento[4].body}</p>
              </div>
              <div className="wkb" aria-hidden="true">
                {Array.from({ length: processBento[4].totalBars }).map((_, idx) => (
                  <span key={idx} className="on" />
                ))}
              </div>
            </div>

            {/* Tile F */}
            <div className="bt bt-f">
              <div>
                <span className="bt-step tn">05</span>
                <h3>{processBento[5].title}</h3>
                <p>{processBento[5].body}</p>
              </div>
              <div style={{ marginTop: '18px' }}>
                <button
                  type="button"
                  className="u-link"
                  onClick={() => navigate('/services')}
                >
                  {processBento[5].cta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. About Editorial Strip */}
      <section className="me" id="about" aria-labelledby="me-title">
        <div className="wrap me-in">
          <div className="me-ph" data-rv>
            <div className="me-ph-img">
              <img src={personalInfo.avatar} alt={personalInfo.name} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px' }}>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>
                {personalInfo.location}
              </span>
              <span className="tag-pill">B.Tech ICT · 2026</span>
            </div>
          </div>

          <div className="me-copy" data-rv>
            <h2 id="me-title">
              I’m Niv.{' '}
              <span>I care about the edge cases nobody notices until production.</span>
            </h2>
            <p>
              {personalInfo.bio[0]} {personalInfo.bio[1]}
            </p>
            <div style={{ marginTop: '20px' }}>
              <button
                type="button"
                className="u-link"
                onClick={() => navigate('/about')}
              >
                Read full story &amp; principles
              </button>
            </div>

            <div className="me-vals">
              {principles.map((pr) => (
                <div className="me-val" key={pr.title}>
                  <strong>{pr.title}</strong>
                  <span>{pr.body}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Resume Section */}
      <section className="cv" id="resume" aria-labelledby="cv-title">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <h2 className="sec-title" id="cv-title">
              My resume<span>.</span>
            </h2>
            <p className="sec-sub">
              The short version: industry roles, education, patents, and engineering stack.
            </p>
          </div>

          <div className="cv-in">
            <div className="cv-card" data-rv>
              <div>
                <span className="cv-card-name">{personalInfo.name}</span>
                <h3 style={{ marginTop: '8px' }}>
                  Full-Stack &amp; AI Systems Engineer, building production workflows and sensor-driven hardware.
                </h3>
              </div>

              <div className="cv-card-actions">
                <a
                  href="/Niv-Sapra-Resume.pdf"
                  download="Niv-Sapra-Resume.pdf"
                  className="btn acc"
                >
                  <span>Download CV</span>
                  <span className="btn-circle">
                    <SlideArrow size={15} />
                  </span>
                </a>
                <button type="button" className="u-link" onClick={onOpenResume}>
                  View in browser
                </button>
              </div>

              <div className="cv-card-foot">
                PDF · 2 pages · {personalInfo.location}
              </div>
            </div>

            <dl className="cv-list" data-rv>
              <div className="cv-row">
                <dt>Now</dt>
                <dd>
                  <div className="cv-item">
                    <div className="cv-item-head">
                      <strong>{experiences[0].role}, {experiences[0].company}</strong>
                      <time>{experiences[0].period}</time>
                    </div>
                    <p>{experiences[0].description}</p>
                  </div>
                </dd>
              </div>

              <div className="cv-row">
                <dt>Before</dt>
                <dd>
                  {experiences.slice(1, 4).map((job) => (
                    <div className="cv-item" key={job.company}>
                      <div className="cv-item-head">
                        <strong>{job.role}, {job.company}</strong>
                        <time>{job.period}</time>
                      </div>
                      <p>{job.description}</p>
                    </div>
                  ))}
                </dd>
              </div>

              <div className="cv-row">
                <dt>Education</dt>
                <dd>
                  <div className="cv-item">
                    <div className="cv-item-head">
                      <strong>{education[0].degree}</strong>
                      <time>{education[0].period}</time>
                    </div>
                    <p>{education[0].institution} · {education[0].score}</p>
                  </div>
                </dd>
              </div>

              <div className="cv-row">
                <dt>Patents</dt>
                <dd>
                  {publications.map((p) => (
                    <div className="cv-item" key={p.applicationNo}>
                      <div className="cv-item-head">
                        <strong>{p.title}</strong>
                        <time>App. {p.applicationNo}</time>
                      </div>
                      <p>{p.status} · {p.date}</p>
                    </div>
                  ))}
                </dd>
              </div>

              <div className="cv-row">
                <dt>Tools</dt>
                <dd className="cv-tools">
                  {[
                    'React / Next.js',
                    'Node.js',
                    'Python',
                    'MCP & n8n',
                    'C# / .NET',
                    'SQL & MongoDB',
                    'Firebase',
                    'Raspberry Pi',
                  ].map((tool) => (
                    <span className="cv-tool-pill" key={tool}>{tool}</span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 8. FAQ — Single-Open Exclusive Accordion */}
      <section className="faq" id="faq" aria-labelledby="faq-title">
        <div className="wrap faq-in">
          <div className="faq-left" data-rv>
            <h2 className="sec-title" id="faq-title">
              Questions, answered<span>.</span>
            </h2>

            <div className="faq-card">
              <img src={personalInfo.avatar} alt={personalInfo.name} />
              <div>
                <p>
                  Still deciding? Send a few lines about your role or project and I’ll reply within one business day.
                </p>
                <button
                  type="button"
                  className="u-link"
                  onClick={() => navigate('/contact')}
                >
                  Write to me
                </button>
              </div>
            </div>
          </div>

          <div className="acc-list" data-rv>
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`acc-i ${isOpen ? 'open' : ''}`} key={item.q}>
                  <button
                    type="button"
                    className="acc-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="pm" aria-hidden="true" />
                  </button>
                  <div className="acc-panel">
                    <div className="acc-panel-inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Closing CTA + Interactive Reaction */}
      <ClosingCTA navigate={navigate} showToast={showToast} />
    </>
  );
}
