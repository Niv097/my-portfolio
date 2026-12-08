import { personalInfo } from '../data/siteData';

export default function LegalPage({ type, navigate }) {
  const isPrivacy = type === 'privacy';

  return (
    <section className="sub-page-top">
      <div className="wrap" style={{ maxWidth: '760px', paddingBottom: '64px' }}>
        <span className="mono" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>
          {isPrivacy ? 'PRIVACY POLICY' : 'TERMS OF USE'}
        </span>
        <h1 className="sec-title" style={{ marginTop: '10px', fontSize: 'clamp(36px, 5vw, 64px)' }}>
          {isPrivacy ? 'Privacy notice' : 'Terms of use'}<span>.</span>
        </h1>
        <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', lineHeight: 1.7, color: 'var(--ink-2)' }}>
          {isPrivacy ? (
            <>
              <p>
                This personal portfolio for {personalInfo.name} does not use tracking cookies, third-party ad networks, or automated profiling.
              </p>
              <p>
                Any information you choose to share via the Contact enquiry wizard or direct email ({personalInfo.email}) is used solely to respond to your engineering, collaboration, or recruitment message.
              </p>
            </>
          ) : (
            <>
              <p>
                All project write-ups, case study metrics, patent details, and software architecture summaries showcased on this site represent work authored or co-invented by {personalInfo.name}.
              </p>
              <p>
                For inquiries regarding open-source repositories or collaboration, please reach out via {personalInfo.email} or GitHub.
              </p>
            </>
          )}
          <div style={{ marginTop: '12px' }}>
            <button type="button" className="u-link" onClick={() => navigate('/')}>
              Return to homepage
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
