import { ArrowUpRight, Github } from 'lucide-react';
import { caseStudies } from '../data/siteData';
import DeviceMockup from './DeviceMockups';
import GesturePlayground from './GesturePlayground';
import SlideArrow from './SlideArrow';

export default function CaseStudyPage({ slug, navigate }) {
  const idx = caseStudies.findIndex((c) => c.id === slug);
  const study = idx >= 0 ? caseStudies[idx] : caseStudies[0];
  const nextStudy = caseStudies[(idx >= 0 ? idx + 1 : 1) % caseStudies.length];

  return (
    <article className="cs-hero">
      <div className="wrap">
        {/* 1. Hero */}
        <div data-rv>
          <div className="cs-idx tn">
            {study.index} / 0{caseStudies.length} · {study.sector}
          </div>
          <h1 className="cs-title">{study.title}</h1>
          <p className="cs-lead">{study.summary}</p>
        </div>

        <div className="cs-hero-stage" data-rv>
          <DeviceMockup type={study.mockupType} />
        </div>

        {/* 2. Facts Bar */}
        <div className="cs-facts" data-rv>
          {study.facts.map((fact) => (
            <div className="cs-fact" key={fact.label}>
              <span>{fact.label}</span>
              {fact.href ? (
                <a href={fact.href} target="_blank" rel="noreferrer" className="u-link">
                  {fact.value} <ArrowUpRight size={14} />
                </a>
              ) : (
                <strong>{fact.value}</strong>
              )}
            </div>
          ))}
        </div>

        {/* 3. Brief & Approach + Decision Table */}
        <div className="cs-story" data-rv>
          <div>
            <h2>The problem</h2>
            <p>{study.brief}</p>

            <h2 style={{ marginTop: '32px' }}>Engineering challenge</h2>
            <p>{study.challenges}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '24px' }}>
              {study.tech.map((t) => (
                <span className="tag-pill" key={t}>{t}</span>
              ))}
            </div>
          </div>

          <div>
            <h2>My approach</h2>
            <p>{study.approach}</p>

            <div className="cs-table">
              {study.decisions.map((d) => (
                <div className="cs-table-row" key={d.decision}>
                  <strong>{d.decision}</strong>
                  <span>{d.reason}</span>
                </div>
              ))}
            </div>

            {study.hasPlayground && <GesturePlayground />}
          </div>
        </div>

        {/* 4 & 5. Metrics & Result */}
        <div className="cs-res" data-rv>
          <h2 className="sec-title" style={{ fontSize: 'clamp(28px, 3.8vw, 48px)' }}>
            The outcome<span>.</span>
          </h2>
          <p style={{ marginTop: '12px', fontSize: '15.5px', color: 'var(--ink-2)', maxWidth: '640px' }}>
            {study.outcome}
          </p>

          <div className="cs-metrics">
            {study.metrics.map((m) => (
              <div className="cs-metric-card" key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>

          {/* 6. Highlights + Links */}
          <div className="cs-bottom-row">
            <div>
              <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>Implementation highlights</h3>
              <ul className="sv-deliv">
                {study.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {study.liveUrl && (
                <a className="btn acc" href={study.liveUrl} target="_blank" rel="noreferrer">
                  <span>Open live site</span>
                  <span className="btn-circle">
                    <SlideArrow size={15} />
                  </span>
                </a>
              )}
              <a className="btn white" href={study.githubUrl} target="_blank" rel="noreferrer">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Github size={15} /> GitHub
                </span>
                <span className="btn-circle">
                  <SlideArrow size={15} />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* 7. Next Project */}
        <button
          type="button"
          className="cs-next"
          onClick={() => navigate(`/works/${nextStudy.id}`)}
        >
          <div>
            <span className="mono tn" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>
              Next project · {nextStudy.index} / 0{caseStudies.length}
            </span>
            <h3>{nextStudy.title}</h3>
            <p style={{ color: 'var(--ink-2)', fontSize: '14px', marginTop: '4px' }}>
              {nextStudy.subtitle}
            </p>
          </div>
          <span className="btn acc" style={{ pointerEvents: 'none' }}>
            <span>Open</span>
            <span className="btn-circle">
              <SlideArrow size={15} />
            </span>
          </span>
        </button>
      </div>
    </article>
  );
}
