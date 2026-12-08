import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { personalInfo } from '../data/siteData';
import SlideArrow from './SlideArrow';

export default function ClosingCTA({ navigate, showToast }) {
  const [ctaHover, setCtaHover] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      showToast('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section className="closing">
      <div className="wrap closing-grid">
        <div className="cl-t" data-rv>
          <div>
            <h2>
              Your next product starts with <em>one short message.</em>
            </h2>
          </div>

          <div className="cl-bottom">
            <button
              type="button"
              className="btn ink"
              onMouseEnter={() => setCtaHover(true)}
              onMouseLeave={() => setCtaHover(false)}
              onFocus={() => setCtaHover(true)}
              onBlur={() => setCtaHover(false)}
              onClick={() => navigate('/contact')}
            >
              <span>Write to me</span>
              <span className="btn-circle">
                <SlideArrow size={15} />
              </span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', fontWeight: 600, marginTop: '4px' }}>
              <span className="pulse-dot" aria-hidden="true" />
              <span>Available for software roles &amp; collaborations</span>
            </div>

            <button
              type="button"
              className="cl-email-copy"
              onClick={copyEmail}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? 'Copied to clipboard!' : personalInfo.email}</span>
            </button>
          </div>
        </div>

        <div className={`cl-i ${ctaHover ? 'is-grin' : ''}`} data-rv>
          <img
            src="/closing-studio.jpg"
            alt="Minimalist pure white and light gold engineering studio desk"
          />
          <div className="cl-badge">
            <span>{ctaHover ? 'Let’s ship something great' : 'Niv Sapra · Gujarat, India'}</span>
            <span style={{ color: 'var(--acc-deep)', fontWeight: 600 }}>
              {ctaHover ? 'Open wizard →' : 'Reply < 24h'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
