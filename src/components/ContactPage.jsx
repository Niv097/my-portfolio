import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowLeft, Check, Copy, Mail } from 'lucide-react';
import { capabilities, contactSteps, personalInfo } from '../data/siteData';
import SlideArrow from './SlideArrow';

const engagementTypes = [
  { label: 'Full-Time Software Role', desc: 'Joining an engineering team building production web or AI systems' },
  { label: 'Freelance / Contract Build', desc: 'End-to-end delivery of a web app, API, or automation pipeline' },
  { label: 'AI & MCP Integration', desc: 'Connecting LLMs to tools, webhooks, and databases via MCP & n8n' },
  { label: 'Embedded / IoT Prototype', desc: 'Raspberry Pi, microcontroller, or sensor-driven hardware system' },
];

const timelines = ['Immediate', 'Within 2–4 weeks', '1–2 months', 'Flexible / Exploring'];

export default function ContactPage({ initialService = '', showToast }) {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState(
    initialService ? [initialService] : []
  );
  const [engagement, setEngagement] = useState(engagementTypes[0].label);
  const [timeline, setTimeline] = useState(timelines[0]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    notes: '',
  });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sentViaApi, setSentViaApi] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedServices((prev) =>
        prev.includes(initialService) ? prev : [...prev, initialService]
      );
    }
  }, [initialService]);

  const toggleService = (title) => {
    setError('');
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((x) => x !== title) : [...prev, title]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      showToast('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const nextStep = () => {
    setError('');
    if (step === 1 && selectedServices.length === 0) {
      setError('Select at least one area so I know how I can help.');
      return;
    }
    if (step === 3) {
      if (!form.name.trim() || !form.email.trim() || !form.notes.trim()) {
        setError('Please enter your name, email, and a short message.');
        return;
      }
      if (!form.email.includes('@')) {
        setError('Please enter a valid email address.');
        return;
      }
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const submitWizard = async () => {
    setError('');
    setSending(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '289f4475-f288-488b-9b7a-a97b981cb991',
          subject: `New Portfolio Inquiry from ${form.name} (${engagement})`,
          from_name: 'Niv Sapra Portfolio',
          replyto: form.email,
          name: form.name,
          email: form.email,
          company: form.company || 'Not specified',
          capabilities: selectedServices.join(', '),
          engagement,
          timeline,
          message: form.notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to send');
      }
      setSentViaApi(true);
      setSubmitted(true);
      showToast(`Sent to ${personalInfo.email}!`);
      try {
        confetti({
          particleCount: 70,
          spread: 65,
          colors: ['#c49633', '#efd89e', '#17140d'],
          origin: { y: 0.65 },
        });
      } catch {
        // ignore
      }
    } catch {
      setSentViaApi(false);
      setSubmitted(true);
      showToast('Could not reach mail relay — use Open in Email App.');
    } finally {
      setSending(false);
    }
  };

  const mailtoBody = encodeURIComponent(
    `Hi Niv,\n\nInterests: ${selectedServices.join(', ') || 'General'}\nEngagement: ${engagement}\nTimeline: ${timeline}\nName: ${form.name}\nCompany/Team: ${form.company || 'N/A'}\n\nMessage:\n${form.notes}`
  );
  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    `[Portfolio] ${engagement} — ${form.name || 'New Enquiry'}`
  )}&body=${mailtoBody}`;

  const progressPct = (step / 4) * 100;

  return (
    <section className="sub-page-top">
      <div className="wrap">
        <div className="ct-grid">
          {/* Left Column */}
          <div data-rv>
            <h1 className="sec-title" style={{ fontSize: 'clamp(42px, 5.8vw, 80px)' }}>
              Tell me about the project<span>.</span>
            </h1>
            <p style={{ marginTop: '16px', fontSize: '15.5px', lineHeight: 1.65, color: 'var(--ink-2)', maxWidth: '460px' }}>
              Looking for a Software Developer, AI &amp; MCP builder, or full-stack collaborator? Walk through the 4 quick steps or write directly.
            </p>

            <div className="ct-meta">
              <div className="ct-meta-row">
                <span>Email</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <a href={`mailto:${personalInfo.email}`} className="u-link">
                    {personalInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email"
                    style={{ color: 'var(--acc-deep)' }}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
              <div className="ct-meta-row">
                <span>Phone</span>
                <strong>{personalInfo.phone}</strong>
              </div>
              <div className="ct-meta-row">
                <span>Where</span>
                <strong>{personalInfo.location}</strong>
              </div>
              <div className="ct-meta-row">
                <span>Reply</span>
                <strong>Within one working day</strong>
              </div>
              <div className="ct-meta-row">
                <span>Status</span>
                <strong style={{ color: 'var(--acc-deep)' }}>{personalInfo.status}</strong>
              </div>
            </div>
          </div>

          {/* Right Column: 4-Step Enquiry Wizard */}
          <div className="enq" data-rv>
            <div className="enq-steps" role="tablist" aria-label="Enquiry steps">
              {[
                { n: '01', label: 'Needs' },
                { n: '02', label: 'Scope' },
                { n: '03', label: 'Details' },
                { n: '04', label: 'Review' },
              ].map((s, idx) => {
                const nStep = idx + 1;
                return (
                  <button
                    key={s.n}
                    type="button"
                    disabled={nStep > step}
                    className={`enq-step-tab ${step === nStep ? 'active' : ''}`}
                    onClick={() => {
                      if (nStep <= step) setStep(nStep);
                    }}
                  >
                    <span className="tn">{s.n}</span> {s.label}
                  </button>
                );
              })}
            </div>

            <div className="enq-track">
              <div className="enq-fill" style={{ width: `${progressPct}%` }} />
            </div>

            {submitted ? (
              <div style={{ padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <span className="tag-pill" style={{ alignSelf: 'flex-start', background: 'var(--paper-3)', color: 'var(--acc-deep)' }}>
                  {sentViaApi ? 'Delivered to inbox' : 'Ready to send'}
                </span>
                <h2 style={{ fontSize: '30px', letterSpacing: '-0.04em' }}>
                  {sentViaApi
                    ? `Thank you, ${form.name}! Your details were sent.`
                    : `Thanks, ${form.name}! Your brief is ready.`}
                </h2>
                <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: 'var(--ink-2)' }}>
                  {sentViaApi ? (
                    <>
                      All selected capabilities, engagement scope, timeline, and your message have been delivered directly to <strong>{personalInfo.email}</strong>.
                    </>
                  ) : (
                    <>
                      Click below to open your email app pre-filled with all details to <strong>{personalInfo.email}</strong>.
                    </>
                  )}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
                  <a className="btn acc" href={mailtoHref}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Mail size={15} /> Open in Email App
                    </span>
                    <span className="btn-circle">
                      <SlideArrow size={15} />
                    </span>
                  </a>
                  <button
                    type="button"
                    className="btn white"
                    onClick={() => {
                      setSubmitted(false);
                      setSentViaApi(false);
                      setStep(1);
                    }}
                  >
                    <span>Send another</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                {step === 1 && (
                  <div>
                    <h2 style={{ fontSize: '26px', letterSpacing: '-0.04em' }}>What do you need?</h2>
                    <p style={{ fontSize: '13.5px', color: 'var(--mute)', marginTop: '4px' }}>
                      Choose as many as apply.
                    </p>

                    <div className="chip-grid">
                      {capabilities.map((cap) => {
                        const sel = selectedServices.includes(cap.title);
                        return (
                          <button
                            key={cap.id}
                            type="button"
                            className={`chip ${sel ? 'selected' : ''}`}
                            aria-pressed={sel}
                            onClick={() => toggleService(cap.title)}
                          >
                            <div className="chip-head">
                              <span className="chip-radio">
                                {sel && <Check size={11} strokeWidth={3} />}
                              </span>
                              <span>{cap.title}</span>
                            </div>
                            <p>{cap.shortDesc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 style={{ fontSize: '26px', letterSpacing: '-0.04em' }}>Scope &amp; timeline</h2>
                    <p style={{ fontSize: '13.5px', color: 'var(--mute)', marginTop: '4px' }}>
                      Pick the engagement style and target start window.
                    </p>

                    <div className="chip-grid">
                      {engagementTypes.map((eg) => {
                        const sel = engagement === eg.label;
                        return (
                          <button
                            key={eg.label}
                            type="button"
                            className={`chip ${sel ? 'selected' : ''}`}
                            aria-pressed={sel}
                            onClick={() => setEngagement(eg.label)}
                          >
                            <div className="chip-head">
                              <span className="chip-radio">
                                {sel && <Check size={11} strokeWidth={3} />}
                              </span>
                              <span>{eg.label}</span>
                            </div>
                            <p>{eg.desc}</p>
                          </button>
                        );
                      })}
                    </div>

                    <div style={{ marginTop: '20px' }}>
                      <div className="mono" style={{ fontSize: '11px', color: 'var(--mute)', marginBottom: '10px' }}>
                        TARGET TIMELINE
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {timelines.map((tl) => (
                          <button
                            key={tl}
                            type="button"
                            className="filter-chip"
                            aria-pressed={timeline === tl}
                            onClick={() => setTimeline(tl)}
                          >
                            {tl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <h2 style={{ fontSize: '26px', letterSpacing: '-0.04em' }}>Your details</h2>
                      <p style={{ fontSize: '13.5px', color: 'var(--mute)', marginTop: '4px' }}>
                        Where should I reply, and what are we building?
                      </p>
                    </div>

                    <div className="enq-row-2">
                      <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px', fontWeight: 600 }}>
                        Name *
                        <input
                          type="text"
                          className="enq-input"
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                      </label>
                      <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px', fontWeight: 600 }}>
                        Email *
                        <input
                          type="email"
                          className="enq-input"
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </label>
                    </div>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px', fontWeight: 600 }}>
                      Company or Team (optional)
                      <input
                        type="text"
                        className="enq-input"
                        placeholder="Organization name"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                      />
                    </label>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px', fontWeight: 600 }}>
                      Role or Project Summary *
                      <textarea
                        rows={4}
                        className="enq-textarea"
                        placeholder="Share the role details, goals, stack, or key questions..."
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      />
                    </label>
                  </div>
                )}

                {step === 4 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <h2 style={{ fontSize: '26px', letterSpacing: '-0.04em' }}>Review your brief</h2>
                    <div className="cs-table" style={{ marginTop: '4px' }}>
                      <div className="cs-table-row">
                        <strong>Capabilities</strong>
                        <span>{selectedServices.join(', ')}</span>
                      </div>
                      <div className="cs-table-row">
                        <strong>Engagement</strong>
                        <span>{engagement} · {timeline}</span>
                      </div>
                      <div className="cs-table-row">
                        <strong>From</strong>
                        <span>{form.name} ({form.email}){form.company ? ` · ${form.company}` : ''}</span>
                      </div>
                      <div className="cs-table-row">
                        <strong>Summary</strong>
                        <span>{form.notes}</span>
                      </div>
                    </div>
                  </div>
                )}

                {error && (
                  <p role="alert" style={{ marginTop: '14px', fontSize: '13px', fontWeight: 600, color: '#9a3412' }}>
                    {error}
                  </p>
                )}

                <div className="enq-foot">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {step > 1 && (
                      <button
                        type="button"
                        className="button-secondary"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        onClick={() => {
                          setError('');
                          setStep((s) => s - 1);
                        }}
                      >
                        <ArrowLeft size={14} /> Back
                      </button>
                    )}
                    <span className="mono tn" style={{ fontSize: '11.5px', color: 'var(--mute)' }}>
                      Step {step} of 4
                    </span>
                  </div>

                  {step < 4 ? (
                    <button type="button" className="btn ink" onClick={nextStep}>
                      <span>Continue</span>
                      <span className="btn-circle">
                        <SlideArrow size={15} />
                      </span>
                    </button>
                  ) : (
                    <button type="button" className="btn acc" disabled={sending} onClick={submitWizard}>
                      <span>{sending ? 'Sending...' : 'Send to my email'}</span>
                      <span className="btn-circle">
                        <SlideArrow size={15} />
                      </span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {/* What Happens Next Timeline */}
        <div className="nx" data-rv>
          <div>
            <span className="mono" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>
              WHAT HAPPENS NEXT
            </span>
            <h2 className="sec-title" style={{ fontSize: 'clamp(30px, 4vw, 48px)', marginTop: '8px' }}>
              From first message to clear next steps<span>.</span>
            </h2>
          </div>

          <div className="nx-seq">
            <div className="nx-line" style={{ height: `${Math.min(100, step * 25)}%` }} aria-hidden="true" />
            {contactSteps.map((cs) => (
              <div className="nx-item" key={cs.time}>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--acc-deep)' }}>
                  {cs.time}
                </span>
                <h3 style={{ fontSize: '20px', letterSpacing: '-0.03em', marginTop: '4px' }}>
                  {cs.title}
                </h3>
                <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--ink-2)', marginTop: '6px' }}>
                  {cs.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
