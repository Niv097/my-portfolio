import { useEffect, useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import { caseStudies } from '../data/siteData';
import DeviceMockup from './DeviceMockups';

const filterOptions = [
  'All',
  'Full-Stack',
  'AI & Systems',
  'Embedded & AI',
  'Enterprise',
  'Patents',
];

export default function WorksPage({ navigate, initialFilter = 'All' }) {
  const [filter, setFilter] = useState(initialFilter);
  const [view, setView] = useState('grid');

  useEffect(() => {
    setFilter(initialFilter || 'All');
  }, [initialFilter]);

  const counts = filterOptions.reduce((acc, opt) => {
    acc[opt] =
      opt === 'All'
        ? caseStudies.length
        : caseStudies.filter((c) => c.filterGroup === opt).length;
    return acc;
  }, {});

  const visible =
    filter === 'All'
      ? caseStudies
      : caseStudies.filter((c) => c.filterGroup === filter);

  return (
    <section className="sub-page-top">
      <div className="wrap">
        <div className="wx-head" data-rv>
          <h1 className="wx-title">
            Work <span className="wx-count tn">({visible.length})</span>
          </h1>
          <div>
            <p style={{ fontSize: '16px', lineHeight: 1.65, color: 'var(--ink-2)', marginBottom: '14px' }}>
              Web applications, AI &amp; MCP servers, cybercrime compliance workflows, embedded Raspberry Pi systems, and two filed Indian patents.
            </p>
            <button
              type="button"
              className="u-link"
              onClick={() => navigate('/contact')}
            >
              Talk about your project
            </button>
          </div>
        </div>

        <div className="wx-controls" data-rv>
          <div className="view-toggle" role="group" aria-label="View layout">
            <button
              type="button"
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
            >
              <LayoutGrid size={14} /> Grid
            </button>
            <button
              type="button"
              aria-pressed={view === 'index'}
              onClick={() => setView('index')}
            >
              <List size={14} /> Index
            </button>
          </div>

          <div className="filter-row" role="group" aria-label="Filter by domain">
            <span className="filter-label">Domain</span>
            {filterOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                className="filter-chip"
                aria-pressed={filter === opt}
                onClick={() => setFilter(opt)}
              >
                {opt} <span className="tn">{counts[opt]}</span>
              </button>
            ))}
          </div>
        </div>

        {view === 'grid' ? (
          <div className="wx-grid">
            {visible.map((item) => (
              <button
                key={item.id}
                type="button"
                className="wx-card"
                data-cursor="View"
                onClick={() => navigate(`/works/${item.id}`)}
              >
                <div className="wx-card-media">
                  <DeviceMockup type={item.mockupType} />
                </div>
                <div className="wx-card-info">
                  <div>
                    <h3>{item.title}</h3>
                    <div className="wx-card-meta">
                      <strong>{item.year}</strong> · {item.scope} · {item.sector}
                    </div>
                  </div>
                  <span className="tag-pill">{item.platform}</span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="wx-index-table">
            <div className="wx-index-head">
              <span>Project</span>
              <span>Sector</span>
              <span>Platform</span>
              <span>Scope</span>
            </div>
            {visible.map((item) => (
              <button
                key={item.id}
                type="button"
                className="wx-index-row"
                data-cursor="View"
                onClick={() => navigate(`/works/${item.id}`)}
              >
                <strong>{item.title}</strong>
                <span style={{ color: 'var(--ink-2)', fontSize: '14px' }}>{item.sector}</span>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--acc-deep)' }}>
                  {item.platform}
                </span>
                <span className="mono tn" style={{ fontSize: '12px', color: 'var(--mute)' }}>
                  {item.year}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
