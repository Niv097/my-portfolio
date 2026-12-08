import { Award, CheckCircle2, Cpu, Database, Fingerprint, GitBranch, ShieldCheck, Workflow } from 'lucide-react';

export default function DeviceMockup({ type = 'hostel', compact = false }) {
  const configs = {
    hostel: {
      url: 'galaxy-hostel-prime-bnao.vercel.app',
      badge: 'Biometric Verified',
      stats: [
        { k: '< 1.2s', v: 'Face Match' },
        { k: 'HMS2025', v: 'Access Gate' },
        { k: 'Synced', v: 'Firebase RTDB' },
      ],
      nodes: [
        { title: 'Face Punch Scan', sub: 'Landmark Check', icon: Fingerprint, gold: true },
        { title: 'Access Code Auth', sub: 'Role Verified', icon: ShieldCheck, gold: false },
        { title: 'Warden Ledger', sub: 'Realtime Commit', icon: Database, gold: false },
      ],
    },
    mcp: {
      url: 'mcp://tools.nivsapra.dev/orchestrator',
      badge: 'Schema Validated',
      stats: [
        { k: 'MCP', v: 'Context Layer' },
        { k: 'n8n', v: 'Graph Engine' },
        { k: '< 250ms', v: 'Webhook Sync' },
      ],
      nodes: [
        { title: 'LLM Intent', sub: 'Prompt Chain', icon: Cpu, gold: false },
        { title: 'MCP Tool Host', sub: 'Schema Guard', icon: Workflow, gold: true },
        { title: 'n8n Webhooks', sub: 'API & DB Exec', icon: GitBranch, gold: false },
      ],
    },
    gesture: {
      url: 'rpi3://gesture-projector/gpio-loop',
      badge: '60 FPS Sensor Loop',
      stats: [
        { k: '< 15ms', v: 'IR Latency' },
        { k: 'RPi 3', v: 'Python + C' },
        { k: 'Active', v: 'LED Telemetry' },
      ],
      nodes: [
        { title: 'IR Sensor Grid', sub: 'Hand Vectors', icon: Fingerprint, gold: false },
        { title: 'Signal Filter', sub: 'Moving Avg', icon: Cpu, gold: true },
        { title: 'Projector Deck', sub: 'Slide / Zoom', icon: CheckCircle2, gold: false },
      ],
    },
    i4c: {
      url: 'lumien-i4c://case-workflow/engine',
      badge: 'i4C Compliant',
      stats: [
        { k: 'Confirm', v: 'Related Flow' },
        { k: 'Hold/Freeze', v: 'Instant Lock' },
        { k: 'SQL Audit', v: 'Indexed Logs' },
      ],
      nodes: [
        { title: 'Portal Intake', sub: 'REST Webhook', icon: Database, gold: false },
        { title: 'Hold / Freeze', sub: 'Case Action', icon: ShieldCheck, gold: true },
        { title: 'Audit Ledger', sub: 'Team Sync', icon: CheckCircle2, gold: false },
      ],
    },
    patents: {
      url: 'ipindia.gov.in · App 202521019339 & 340',
      badge: 'Published IPR',
      stats: [
        { k: '2 Patents', v: 'March 2025' },
        { k: '19339', v: 'Smart Rain' },
        { k: '19340', v: 'Bike Assist' },
      ],
      nodes: [
        { title: 'Sensor Array', sub: 'Rain / Tilt', icon: Cpu, gold: false },
        { title: 'MCU Control', sub: 'Failsafe Logic', icon: Award, gold: true },
        { title: 'Motor Actuate', sub: 'Cover / Rack', icon: CheckCircle2, gold: false },
      ],
    },
    dotnet: {
      url: 'tss://enterprise-services/aspnet-mvc',
      badge: 'ASP.NET MVC',
      stats: [
        { k: 'C# .NET', v: 'Core Services' },
        { k: 'LINQ', v: 'Type-Safe ORM' },
        { k: 'MS SQL', v: 'Enterprise DB' },
      ],
      nodes: [
        { title: 'Controller', sub: 'REST Route', icon: Workflow, gold: false },
        { title: 'Service Layer', sub: 'LINQ Rules', icon: Cpu, gold: true },
        { title: 'MS SQL Server', sub: 'Unit Tested', icon: Database, gold: false },
      ],
    },
    mern: {
      url: 'codejunctions://mern-client-delivery',
      badge: 'React + Express',
      stats: [
        { k: '< 1.0s', v: 'Client Load' },
        { k: 'React', v: 'Responsive UI' },
        { k: 'MongoDB', v: 'REST APIs' },
      ],
      nodes: [
        { title: 'React UI', sub: 'Tailwind Grid', icon: Workflow, gold: true },
        { title: 'Express API', sub: 'Token Auth', icon: ShieldCheck, gold: false },
        { title: 'MongoDB', sub: 'Cached Data', icon: Database, gold: false },
      ],
    },
    muiir: {
      url: 'muiir.marwadiuniversity.ac.in',
      badge: 'Campus Showcase',
      stats: [
        { k: 'HTML5', v: 'Semantic Grid' },
        { k: 'CSS3', v: 'Responsive UI' },
        { k: 'MUIIR', v: 'Research Hub' },
      ],
      nodes: [
        { title: 'Project Grid', sub: 'Catalog View', icon: Workflow, gold: true },
        { title: 'Spec Cards', sub: 'Hardware Info', icon: Cpu, gold: false },
        { title: 'Visitor Portal', sub: 'Accessible', icon: CheckCircle2, gold: false },
      ],
    },
  };

  const cfg = configs[type] || configs.hostel;

  return (
    <div className="wk-mockup-frame" style={compact ? { padding: '12px' } : undefined}>
      <div className="mk-bar">
        <div className="mk-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="mk-url">{cfg.url}</span>
        {!compact && <span className="tag-pill" style={{ background: '#fbf6e8', color: '#966e1a' }}>{cfg.badge}</span>}
      </div>

      <div className="mk-grid">
        {cfg.stats.map((s) => (
          <div className="mk-stat" key={s.k}>
            <strong>{s.k}</strong>
            <span>{s.v}</span>
          </div>
        ))}
      </div>

      {!compact && (
        <div className="mk-flow">
          {cfg.nodes.map((node) => {
            const Icon = node.icon;
            return (
              <div className={`mk-node ${node.gold ? 'gold' : ''}`} key={node.title}>
                <Icon size={16} color={node.gold ? '#966e1a' : '#4f4637'} strokeWidth={1.8} />
                <span className="mk-node-title">{node.title}</span>
                <span className="mk-node-sub">{node.sub}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
