import {
  certifications,
  education,
  experiences,
  personalInfo,
  platformCounts,
  principles,
  publications,
  skillCategories,
} from '../data/siteData';
import ClosingCTA from './ClosingCTA';
import SlideArrow from './SlideArrow';

export default function AboutPage({ navigate, onOpenResume, showToast }) {
  return (
    <div className="sub-page-top">
      <div className="wrap">
        {/* Hero */}
        <div className="wx-head" data-rv>
          <h1 className="sec-title" style={{ fontSize: 'clamp(44px, 6vw, 84px)' }}>
            I architect systems, then I ship them<span>.</span>
          </h1>
          <div>
            <p style={{ fontSize: '16px', lineHeight: 1.65, color: 'var(--ink-2)', marginBottom: '20px' }}>
              I’m {personalInfo.name}, a Software Developer and AI Systems Engineer in {personalInfo.location}. From enterprise cybercrime workflows to MCP servers and sensor hardware, I take products from architecture to live deployment.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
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
              <button type="button" className="u-link" onClick={onOpenResume}>
                View full resume
              </button>
            </div>
          </div>
        </div>

        {/* Studio / Workspace Feature Card */}
        <div className="ab-studio-grid" data-rv>
          <div>
            <span className="mono" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>
              ONE ENGINEER, START TO FINISH
            </span>
            <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', letterSpacing: '-0.045em', marginTop: '10px' }}>
              Software, GenAI orchestration, and physical electronics under one roof.
            </h2>
            <p style={{ marginTop: '14px', fontSize: '15px', lineHeight: 1.7, color: 'var(--ink-2)' }}>
              {personalInfo.bio[0]} {personalInfo.bio[1]}
            </p>
            <div className="plat-pills" style={{ marginTop: '24px' }}>
              {platformCounts.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  className="plat-pill"
                  onClick={() => navigate(`/works?filter=${encodeURIComponent(p.filter)}`)}
                >
                  <span>{p.name}</span>
                  <span className="cnt tn">{p.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              border: '1px solid var(--rule)',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <img
              src={personalInfo.avatar}
              alt={personalInfo.name}
              style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: '12px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '15px' }}>{personalInfo.name}</strong>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>
                Lumien-India · Software Developer
              </span>
            </div>
          </div>
        </div>

        {/* 4 Numbered Principles */}
        <section style={{ padding: '72px 0' }} data-rv>
          <h2 className="sec-title" style={{ fontSize: 'clamp(32px, 4.5vw, 56px)' }}>
            What I hold to<span>.</span>
          </h2>
          <div className="prn-grid">
            {principles.map((p) => (
              <div className="prn-card" key={p.num}>
                <span className="mono tn" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>
                  {p.num}
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3-Column Highlights: Experience / Education / Patents & Certs */}
        <section style={{ paddingBottom: '56px', borderTop: '1px solid var(--rule)', paddingTop: '56px' }} data-rv>
          <div className="intro-cols" style={{ borderTop: 0, marginTop: 0 }}>
            <div className="intro-col">
              <span className="mono" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>01 · EXPERIENCE</span>
              <h3 style={{ marginTop: '8px' }}>5 Roles &amp; Internships</h3>
              {experiences.map((e) => (
                <p key={e.company} style={{ marginTop: '8px', fontSize: '13px' }}>
                  <strong>{e.role}</strong> · {e.company} ({e.period})
                </p>
              ))}
            </div>

            <div className="intro-col">
              <span className="mono" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>02 · EDUCATION</span>
              <h3 style={{ marginTop: '8px' }}>Academic Foundation</h3>
              {education.map((ed) => (
                <p key={ed.institution} style={{ marginTop: '8px', fontSize: '13px' }}>
                  <strong>{ed.degree}</strong> · {ed.institution} ({ed.score})
                </p>
              ))}
            </div>

            <div className="intro-col">
              <span className="mono" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>03 · PATENTS &amp; CERTS</span>
              <h3 style={{ marginTop: '8px' }}>IPR &amp; Credentials</h3>
              {publications.map((pub) => (
                <p key={pub.applicationNo} style={{ marginTop: '8px', fontSize: '13px' }}>
                  <strong>{pub.title}</strong> · App. {pub.applicationNo}
                </p>
              ))}
              {certifications.map((c) => (
                <p key={c.title} style={{ marginTop: '8px', fontSize: '13px' }}>
                  {c.title} ({c.issuer}, {c.date})
                </p>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div style={{ marginTop: '42px', paddingTop: '32px', borderTop: '1px solid var(--rule)' }}>
            <h3 style={{ fontSize: '20px', letterSpacing: '-0.03em', marginBottom: '16px' }}>
              Technical Skill Matrix
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              {skillCategories.map((cat) => (
                <div
                  key={cat.category}
                  style={{
                    padding: '18px',
                    borderRadius: '16px',
                    background: 'var(--paper-2)',
                    border: '1px solid var(--rule)',
                  }}
                >
                  <strong style={{ fontSize: '14px' }}>{cat.category}</strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                    {cat.skills.map((s) => (
                      <span className="tag-pill" key={s.name}>{s.name}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <ClosingCTA navigate={navigate} showToast={showToast} />
    </div>
  );
}
