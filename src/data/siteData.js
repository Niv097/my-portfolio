import {
  certifications,
  education,
  experiences,
  personalInfo,
  projects,
  publications,
  skillCategories,
  stats,
} from './portfolioData';

export {
  certifications,
  education,
  experiences,
  personalInfo,
  projects,
  publications,
  skillCategories,
  stats,
};

export const platformCounts = [
  { name: 'Full-Stack', count: 3, filter: 'Full-Stack', icon: 'layers' },
  { name: 'AI & MCP', count: 2, filter: 'AI & Systems', icon: 'cpu' },
  { name: 'Embedded & IoT', count: 3, filter: 'Embedded & AI', icon: 'chip' },
  { name: 'Enterprise (.NET / SQL)', count: 2, filter: 'Enterprise', icon: 'database' },
  { name: 'IPR Patents', count: 2, filter: 'Patents', icon: 'award' },
  { name: 'React & Next.js', count: 4, filter: 'Full-Stack', icon: 'code' },
];

export const caseStudies = [
  {
    id: 'galaxy-hostel',
    index: '01',
    title: 'Galaxy Prime Hostel',
    subtitle: 'Biometric Face-Punch & Hostel Management Portal',
    sector: 'Full-Stack · SaaS',
    platform: 'Next.js & Firebase',
    filterGroup: 'Full-Stack',
    scope: 'Full-Stack Web App',
    year: '2025',
    badge: 'Live on Vercel',
    summary:
      'Comprehensive hostel portal pairing Firebase realtime databases and HMS2025 access-code control with a biometric Face Punch attendance system.',
    outcome: '< 1.2s biometric verification · Live production on Vercel',
    tech: ['Next.js', 'Firebase', 'Face Recognition', 'Biometrics', 'Tailwind CSS'],
    liveUrl: 'https://galaxy-hostel-prime-bnao.vercel.app/',
    githubUrl: 'https://github.com/Niv097',
    featured: true,
    tone: 'champagne',
    mockupType: 'hostel',
    facts: [
      { label: 'Role', value: 'Full-Stack Engineer' },
      { label: 'Platform', value: 'Next.js · Firebase' },
      { label: 'Security', value: 'Code (HMS2025) + Face Punch' },
      { label: 'Status', value: 'Live Deployment', href: 'https://galaxy-hostel-prime-bnao.vercel.app/' },
    ],
    brief:
      'Traditional hostel attendance logs and gate registries rely on paper sheets or easily shared ID cards, creating gaps in student verification and slow warden administration.',
    approach:
      'Built a Next.js web application connected to Firebase Realtime Database and Auth, gated by access codes and a client-side Face Punch landmark verification check so attendance commits only on verified facial match.',
    decisions: [
      { decision: 'Client-side landmark verification', reason: 'Keeps verification latency under 1.2 seconds without heavy backend GPU servers.' },
      { decision: 'Access-code gated actions (HMS2025)', reason: 'Prevents unauthorized room booking edits or spoofed attendance submissions.' },
      { decision: 'Firebase Realtime Database sync', reason: 'Gives wardens instant visibility into check-ins, room capacity, and student ledgers.' },
    ],
    metrics: [
      { value: '< 1.2s', label: 'Verification speed' },
      { value: 'Live', label: 'Hosted on Vercel' },
      { value: '2-Factor', label: 'Code + Biometric' },
      { value: 'Real-time', label: 'Firebase ledger sync' },
    ],
    challenges:
      'Ensuring lighting-invariant facial feature extraction on standard mobile webcams and rejecting false positives before writing records to Firebase.',
    highlights: [
      'Integrated Face Punch recognition validating attendance strictly upon matching facial scan',
      'Code-gated administration with real-time Firebase authentication & ledger sync',
      'Production deployment handling student room bookings and warden workflows',
    ],
  },
  {
    id: 'mcp-n8n-server',
    index: '02',
    title: 'MCP & n8n AI Workflows',
    subtitle: 'Deterministic Tool-Calling & Automated Agent Pipelines',
    sector: 'AI & Systems · Automation',
    platform: 'MCP & n8n',
    filterGroup: 'AI & Systems',
    scope: 'Agent Infrastructure',
    year: '2025',
    badge: 'GenAI & MCP',
    summary:
      'Model Context Protocol (MCP) server integration paired with n8n workflow graphs to connect LLMs reliably to external APIs, webhooks, and databases.',
    outcome: 'Structured MCP context · < 250ms tool orchestration',
    tech: ['Model Context Protocol (MCP)', 'n8n', 'LLMs', 'Node.js', 'REST APIs', 'Webhooks'],
    liveUrl: '',
    githubUrl: 'https://github.com/Niv097',
    featured: true,
    tone: 'ivory',
    mockupType: 'mcp',
    facts: [
      { label: 'Role', value: 'AI Engineering Intern (ARInspects)' },
      { label: 'Protocol', value: 'Model Context Protocol (MCP)' },
      { label: 'Orchestration', value: 'n8n Graphs & Webhooks' },
      { label: 'Latency', value: '< 250ms tool dispatch' },
    ],
    brief:
      'Standalone language models lack real-time access to live corporate APIs, local databases, and dependable multi-step workflow execution.',
    approach:
      'Implemented a structured MCP server alongside event-driven n8n automation graphs, letting LLMs discover schemas, validate tool inputs, and invoke external webhooks safely.',
    decisions: [
      { decision: 'Strict JSON Schema tool validation', reason: 'Prevents malformed or hallucinated model arguments from triggering downstream webhooks.' },
      { decision: 'Decoupled n8n orchestration layer', reason: 'Separates deterministic business workflows and retries from LLM prompt reasoning.' },
      { decision: 'Prompt evaluation chains', reason: 'Verifies consistent production outputs before external API execution.' },
    ],
    metrics: [
      { value: 'MCP', label: 'Standard protocol' },
      { value: '< 250ms', label: 'Tool call latency' },
      { value: 'n8n', label: 'Multi-step graphs' },
      { value: 'Schema', label: 'Validated execution' },
    ],
    challenges:
      'Designing fail-safe schema boundaries around LLM tool calls so unexpected model outputs never corrupt webhook execution or database state.',
    highlights: [
      'Implemented structured context orchestration with Model Context Protocol (MCP)',
      'Built multi-step event-driven n8n pipelines across APIs and webhooks',
      'Connected language models directly to local database query tools',
    ],
  },
  {
    id: 'gesture-control',
    index: '03',
    title: 'Gesture-Controlled Projector',
    subtitle: 'Touchless Hardware & Python IR Control Station',
    sector: 'Embedded & AI · Hardware',
    platform: 'Raspberry Pi & Python',
    filterGroup: 'Embedded & AI',
    scope: 'Hardware + Interactive Sim',
    year: '2024',
    badge: 'Interactive Demo',
    summary:
      'Touchless hardware + software control system enabling presenters to navigate slides, zoom, toggle laser/power, and adjust volume using hand gestures.',
    outcome: '< 15ms detection latency · Built-in 60 FPS browser simulator',
    tech: ['Raspberry Pi 3', 'Python', 'IR Sensors', 'Embedded C', 'Hardware PWM'],
    liveUrl: '',
    githubUrl: 'https://github.com/Niv097',
    featured: true,
    hasPlayground: true,
    tone: 'gold-soft',
    mockupType: 'gesture',
    facts: [
      { label: 'Hardware', value: 'Raspberry Pi 3 · IR Sensors' },
      { label: 'Firmware', value: 'Python · Embedded C' },
      { label: 'Latency', value: '< 15ms gesture trigger' },
      { label: 'Simulator', value: 'Interactive in case study' },
    ],
    brief:
      'Presenters in lecture halls regularly lose flow due to missing clickers, dead batteries, or having to walk back to their laptop to change slides or zoom.',
    approach:
      'Built a Raspberry Pi 3 gesture station powered by an IR sensor array, hardware switches, active status LEDs, and a Python/C moving-average signal filter.',
    decisions: [
      { decision: 'Moving-average signal smoothing in C/Python', reason: 'Filters out ambient sunlight noise and false IR triggers in bright classrooms.' },
      { decision: 'Active LED state feedback', reason: 'Gives presenters immediate visual confirmation when a gesture registers.' },
      { decision: '5V USB-C power envelope', reason: 'Lets the entire controller plug straight into a laptop or projector port.' },
    ],
    metrics: [
      { value: '< 15ms', label: 'Detection latency' },
      { value: 'RPi 3', label: 'Hardware compute' },
      { value: 'IR Grid', label: 'Touchless array' },
      { value: '60 FPS', label: 'Interactive simulator' },
    ],
    challenges:
      'Eliminating infrared interference caused by classroom sunlight using moving-average digital filtering and threshold calibration.',
    highlights: [
      'Engineered on Raspberry Pi 3 with IR sensors, switches, and real-time Python logic',
      'Live LED telemetry signaling detected gesture directions and modes',
      'Includes an interactive Gesture Simulator right inside this case study',
    ],
  },
  {
    id: 'cybercrime-i4c',
    index: '04',
    title: 'i4C Cybercrime Case Engine',
    subtitle: 'Regulatory Investigation & Hold/Freeze Workflows',
    sector: 'Enterprise · GovTech',
    platform: 'Node.js & SQL',
    filterGroup: 'Enterprise',
    scope: 'Production Backend',
    year: '2025 – Present',
    badge: 'Lumien-India',
    summary:
      'Enterprise cybercrime case management workflows aligned with Indian Cyber Crime Coordination Centre (i4C) operational and audit requirements.',
    outcome: 'Confirm Related · Hold/Freeze · Audit-grade SQL tracking',
    tech: ['Node.js', 'REST APIs', 'SQL', 'i4C Compliance', 'Case Workflows', 'Backend Automation'],
    liveUrl: '',
    githubUrl: 'https://github.com/Niv097',
    featured: true,
    tone: 'white-gold',
    mockupType: 'i4c',
    facts: [
      { label: 'Company', value: 'Lumien-India, Ahmedabad' },
      { label: 'Role', value: 'Software Developer (Full-Time)' },
      { label: 'Compliance', value: 'i4C Regulatory Workflows' },
      { label: 'Stack', value: 'Node.js · REST APIs · SQL' },
    ],
    brief:
      'High-stakes cyber fraud investigations require deterministic state transitions, strict audit trails, and rapid synchronization between reporting portals and enforcement teams.',
    approach:
      'Implemented core operational case modules — Confirm Related, Initiate Hold/Freeze, and Mark Not Related — backed by automated REST API pipelines and optimized SQL audit queries.',
    decisions: [
      { decision: 'Explicit case-state machine transitions', reason: 'Guarantees every Hold/Freeze or Related classification carries full regulatory audit context.' },
      { decision: 'Indexed SQL query optimization', reason: 'Keeps investigation lookups responsive across large volumes of fraud records.' },
      { decision: 'Automated portal-to-team API sync', reason: 'Reduces manual handoff delays during time-sensitive financial freeze windows.' },
    ],
    metrics: [
      { value: 'i4C', label: 'Regulatory aligned' },
      { value: '3 Core', label: 'Case action modules' },
      { value: 'Audit', label: 'Traceable state logs' },
      { value: 'Live', label: 'Production system' },
    ],
    challenges:
      'Maintaining sub-second query speed and zero lost audit events across high-volume fraud case records under strict regulatory rules.',
    highlights: [
      'Implemented Confirm Related, Initiate Hold/Freeze, and Mark Not Related modules',
      'Integrated RESTful APIs for real-time data exchange between reporting & investigation teams',
      'Optimized SQL queries and audit tracking for large fraud datasets',
    ],
  },
  {
    id: 'ipr-patents',
    index: '05',
    title: 'Adaptive IPR Hardware Patents',
    subtitle: 'Two Officially Filed Indian Patent Innovations (2025)',
    sector: 'Hardware & Sensors · IPR',
    platform: 'Microcontrollers & Sensors',
    filterGroup: 'Patents',
    scope: '2 Filed Patents',
    year: 'March 2025',
    badge: 'IPR Published',
    summary:
      'Two officially filed Indian Patents (Applications 202521019339 & 202521019340) combining adaptive sensors, microcontrollers, and mechanical actuation.',
    outcome: 'App No. 202521019339 & 202521019340 · Marwadi University',
    tech: ['Rain Sensors', 'Adaptive Sensors', 'Microcontrollers', 'Actuators', 'Motor Drivers', 'IPR'],
    liveUrl: '',
    githubUrl: 'https://github.com/Niv097',
    featured: true,
    tone: 'champagne',
    mockupType: 'patents',
    facts: [
      { label: 'Applications', value: '202521019339 & 202521019340' },
      { label: 'Status', value: 'Published / IPR Filed (Mar 2025)' },
      { label: 'Institution', value: 'Marwadi University Mentorship' },
      { label: 'Co-Inventors', value: 'Prof. C. Parmar, V. Dubey, M. Solanki' },
    ],
    brief:
      'Everyday outdoor mobility and weather protection suffer from manual effort, delayed responses to sudden rain, and poor ergonomics in crowded urban racks.',
    approach:
      'Co-invented two sensor-driven hardware devices: (1) Smart Rain Protection Device for rapid motorized cover deployment, and (2) Adaptable Bicycle Parking Assistive Device using orientation & alignment sensing.',
    decisions: [
      { decision: 'Precipitation-triggered failsafe actuation', reason: 'Deploys protective covers automatically while preventing wind-load mechanical damage.' },
      { decision: 'Orientation & rack-alignment sensor array', reason: 'Reduces physical strain when docking bicycles in tight urban spaces.' },
      { decision: 'Formal IPR patent specification & filing', reason: 'Documented mechanical schematics, sensor logic, and novel claims under faculty mentorship.' },
    ],
    metrics: [
      { value: '2', label: 'Filed Indian Patents' },
      { value: 'Mar 2025', label: 'Filing date' },
      { value: 'IPR', label: 'Published status' },
      { value: 'Hardware', label: 'Sensor + Actuator' },
    ],
    challenges:
      'Balancing rapid motorized actuation speed with mechanical failsafes and low-power microcontroller standby sensing.',
    highlights: [
      'Smart Rain Protection Device — Application No. 202521019339 (March 2025)',
      'Adaptable Bicycle Parking Assistive Device — Application No. 202521019340 (March 2025)',
      'Filed under Marwadi University faculty mentorship with full hardware architecture',
    ],
  },
  {
    id: 'dotnet-enterprise',
    index: '06',
    title: 'Enterprise .NET Web Services',
    subtitle: 'ASP.NET MVC & MS SQL Server Backend Architecture',
    sector: 'Enterprise · FinTech/Ops',
    platform: 'C# / .NET & SQL Server',
    filterGroup: 'Enterprise',
    scope: 'Backend Engineering',
    year: '2025',
    badge: 'TSS Consultancy',
    summary:
      'Scalable enterprise web modules engineered with C#, ASP.NET MVC patterns, LINQ data layers, and Microsoft SQL Server during internship at TSS Consultancy.',
    outcome: 'Clean MVC layers · Unit-tested REST APIs',
    tech: ['C#', '.NET', 'ASP.NET MVC', 'LINQ', 'MS SQL Server', 'REST APIs'],
    liveUrl: '',
    githubUrl: 'https://github.com/Niv097',
    featured: false,
    tone: 'ivory',
    mockupType: 'dotnet',
    facts: [
      { label: 'Company', value: 'TSS Consultancy, Rajkot' },
      { label: 'Duration', value: 'Jan 2025 – May 2025' },
      { label: 'Stack', value: 'C# · ASP.NET MVC · MS SQL' },
      { label: 'Focus', value: 'Enterprise Backend & Testing' },
    ],
    brief:
      'Enterprise applications require strict separation of concerns, type-safe database querying, and reliable code review discipline.',
    approach:
      'Built MVC-structured services integrating LINQ queries with MS SQL Server, paired with unit tests and senior engineer code reviews.',
    decisions: [
      { decision: 'ASP.NET MVC + LINQ abstraction', reason: 'Keeps business rules decoupled from SQL schema details and easy to test.' },
      { decision: 'Peer code reviews & unit coverage', reason: 'Catches edge-case validation issues before staging deployment.' },
    ],
    metrics: [
      { value: 'MVC', label: 'Clean architecture' },
      { value: 'SQL', label: 'MS SQL Server' },
      { value: '5 mo', label: 'Engineering tenure' },
      { value: 'C#', label: 'Type-safe backend' },
    ],
    challenges:
      'Translating complex enterprise business validations into maintainable LINQ queries without N+1 database bottlenecks.',
    highlights: [
      'Mastered .NET Core fundamentals, MVC patterns, and LINQ queries',
      'Engineered secure backend services backed by Microsoft SQL Server',
      'Participated in enterprise code reviews and unit testing cycles',
    ],
  },
  {
    id: 'mern-client-apps',
    index: '07',
    title: 'MERN Client Web Products',
    subtitle: 'Responsive React Interfaces & Express/MongoDB APIs',
    sector: 'Full-Stack · Web',
    platform: 'MERN Stack',
    filterGroup: 'Full-Stack',
    scope: 'Client Delivery',
    year: '2024',
    badge: 'Code Junctions',
    summary:
      'Client-facing React applications backed by Node.js, Express, and MongoDB with authentication, optimistic caching, and mobile-first Tailwind UI.',
    outcome: 'Sub-second load times · Responsive across viewports',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: '',
    githubUrl: 'https://github.com/Niv097',
    featured: false,
    tone: 'gold-soft',
    mockupType: 'mern',
    facts: [
      { label: 'Company', value: 'Code Junctions (Remote)' },
      { label: 'Duration', value: 'July 2024 – Sep 2024' },
      { label: 'Stack', value: 'React · Node · Express · MongoDB' },
      { label: 'Focus', value: 'Frontend UX & API Integration' },
    ],
    brief:
      'Client web products needed crisp, fast React interfaces connected cleanly to REST APIs with reliable authentication.',
    approach:
      'Delivered mobile-responsive React UIs paired with Express/MongoDB APIs, token authentication, and optimistic UI updates.',
    decisions: [
      { decision: 'Optimistic client-side state updates', reason: 'Makes interactions feel instantaneous while API requests complete in the background.' },
      { decision: 'Mobile-first Tailwind components', reason: 'Ensures consistent cross-browser layout across phones and desktops.' },
    ],
    metrics: [
      { value: '< 1s', label: 'Load target' },
      { value: 'MERN', label: 'End-to-end JS' },
      { value: 'Auth', label: 'Token security' },
      { value: 'Remote', label: 'Agile delivery' },
    ],
    challenges:
      'Synchronizing optimistic UI state gracefully when API requests encounter validation errors or network drops.',
    highlights: [
      'Translated client specs into mobile-responsive React interfaces',
      'Integrated secure REST APIs, authentication, and client caching',
      'Verified cross-browser polish and fast initial load times',
    ],
  },
  {
    id: 'muiir-portal',
    index: '08',
    title: 'MUIIR Innovation Showcase',
    subtitle: 'University Research & Student Product Portal',
    sector: 'Web · Showcase',
    platform: 'HTML / CSS / JS',
    filterGroup: 'Embedded & AI',
    scope: 'Interactive Portal',
    year: '2023',
    badge: 'Marwadi University',
    summary:
      'Interactive innovation portal built for Marwadi University MUIIR Center to organize and display student hardware prototypes and research products.',
    outcome: 'Improved research discovery for campus visitors & evaluators',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'UI Design', 'Responsive Layout'],
    liveUrl: '',
    githubUrl: 'https://github.com/Niv097',
    featured: false,
    tone: 'white-gold',
    mockupType: 'muiir',
    facts: [
      { label: 'Organization', value: 'MUIIR Center, Marwadi University' },
      { label: 'Duration', value: 'Jan 2023 – Mar 2023' },
      { label: 'Stack', value: 'HTML5 · CSS3 · JavaScript' },
      { label: 'Focus', value: 'Product Showcase UX' },
    ],
    brief:
      'University research and student hardware prototypes lacked a centralized, easy-to-browse digital showcase for visitors and reviewers.',
    approach:
      'Designed and built a clean, responsive catalog layout highlighting prototype specifications, teams, and visual displays.',
    decisions: [
      { decision: 'Structured catalog cards & clear specs', reason: 'Helps external evaluators quickly understand each student innovation.' },
    ],
    metrics: [
      { value: '2023', label: 'First internship' },
      { value: 'MUIIR', label: 'University hub' },
      { value: '100%', label: 'Responsive UI' },
      { value: 'Fast', label: 'Zero-bloat vanilla' },
    ],
    challenges:
      'Organizing diverse hardware and software student projects into one consistent visual template.',
    highlights: [
      'Built responsive catalog layouts for student and faculty innovations',
      'Improved accessibility and project discoverability for visitors',
    ],
  },
];

export const capabilities = [
  {
    id: 'fullstack',
    number: '01',
    title: 'Full-Stack Web',
    shortDesc: 'Production React and Next.js applications backed by clean databases and authentication.',
    timing: '2 to 4 weeks',
    builtOn: 'React, Next.js, Node.js, Firebase, MongoDB, Tailwind CSS',
    projectTag: '01 / 05 · Galaxy Prime Hostel',
    mockupType: 'hostel',
    longDesc:
      'Web applications engineered from scratch for speed, clarity, and real user workflows — from biometric portals to responsive client dashboards.',
    deliverables: [
      'Responsive React & Next.js frontend architecture',
      'Role-based authentication & access-code gating',
      'Realtime Firebase or MongoDB data modeling',
      'Clean REST API integration & optimistic caching',
      'Mobile-first layouts tested across viewports',
      'Production deployment & handoff documentation',
    ],
  },
  {
    id: 'ai-systems',
    number: '02',
    title: 'AI & MCP Systems',
    shortDesc: 'Model Context Protocol servers, LLM tool calling, and n8n workflow automation.',
    timing: '1 to 3 weeks',
    builtOn: 'Model Context Protocol (MCP), n8n, LLMs, Node.js, Webhooks',
    projectTag: '02 / 05 · MCP & n8n Server',
    mockupType: 'mcp',
    longDesc:
      'Connecting language models to real tools, databases, and multi-step business automation without fragile prompt guesswork.',
    deliverables: [
      'Custom MCP server & deterministic tool schemas',
      'n8n workflow graphs & webhook orchestration',
      'Structured prompt chains & output validation',
      'Database & third-party API tool bindings',
      'Guardrails against malformed model arguments',
      'Latency tuning & failure retry handling',
    ],
  },
  {
    id: 'backend',
    number: '03',
    title: 'Backend & APIs',
    shortDesc: 'Audit-ready enterprise workflows, RESTful services, and high-speed SQL queries.',
    timing: '2 to 5 weeks',
    builtOn: 'Node.js, C# / .NET, ASP.NET MVC, MySQL, MS SQL Server',
    projectTag: '03 / 05 · i4C Cybercrime Engine',
    mockupType: 'i4c',
    longDesc:
      'Reliable backend systems built for regulatory accuracy, clean state machines, and responsive database queries at scale.',
    deliverables: [
      'RESTful API design with strict payload validation',
      'Deterministic workflow & compliance state machines',
      'MS SQL Server & MySQL query optimization',
      'Audit trail logging & error instrumentation',
      '.NET MVC / Node.js modular service layers',
      'Unit testing & Postman collection handoff',
    ],
  },
  {
    id: 'embedded',
    number: '04',
    title: 'Embedded & IoT',
    shortDesc: 'Raspberry Pi systems, sensor arrays, microcontroller firmware, and hardware prototypes.',
    timing: '2 to 6 weeks',
    builtOn: 'Raspberry Pi, Python, Embedded C, C/C++, UART/I2C/SPI, Sensors',
    projectTag: '04 / 05 · Gesture Projector & Patents',
    mockupType: 'gesture',
    longDesc:
      'Bridging physical sensors and actuators with real-time software logic — backed by 2 officially filed Indian Patents (IPR).',
    deliverables: [
      'Raspberry Pi & microcontroller firmware (Python / C)',
      'IR, rain, and orientation sensor signal filtering',
      'Motor driver & mechanical actuator control',
      'UART / I2C / SPI peripheral interfacing',
      'Hardware status telemetry & LED indicators',
      'Technical documentation & IPR patent schematics',
    ],
  },
  {
    id: 'consulting',
    number: '05',
    title: 'UI/UX & Consulting',
    shortDesc: 'Interactive interfaces, technical prototyping, and full-time engineering collaboration.',
    timing: 'Ongoing or sprint',
    builtOn: 'Figma-grade UI, React, Accessibility, System Architecture',
    projectTag: '05 / 05 · Engineering Craft',
    mockupType: 'patents',
    longDesc:
      'From early architecture decisions to polished interfaces and code reviews — bringing product sense and hands-on engineering together.',
    deliverables: [
      'End-to-end UI implementation with tactile motion',
      'System architecture & database schema planning',
      'Performance optimization & clean code refactors',
      'Interactive product demos & prototypes',
      'Cross-functional collaboration with product teams',
      'Long-term feature iteration & support',
    ],
  },
];

export const processBento = [
  {
    id: 'bt-a',
    step: '01',
    title: 'Discover & Scope',
    body: 'Clear requirements, user flows, and data boundaries mapped out before a single line of code moves.',
  },
  {
    id: 'bt-b',
    step: '02',
    title: 'Architect & Build',
    body: 'Clean APIs, database schemas, and modular frontend components built in transparent weekly milestones.',
    bullets: [
      'Frontend + API contracts locked early',
      'Structured MCP / workflow schemas',
      'Clean commits & testable modules',
    ],
    totalBars: 12,
    activeBars: 8,
  },
  {
    id: 'bt-c',
    metric: '2–6',
    unit: 'weeks',
    title: 'Concept to shipped build',
    body: 'Focused engineering sprints from architecture spec to live deployment.',
  },
  {
    id: 'bt-d',
    step: '03',
    title: 'Integrate & Verify',
    body: 'Edge cases, latency budgets, and real device testing checked thoroughly before launch.',
  },
  {
    id: 'bt-e',
    step: '04',
    title: 'AI, Hardware & Scale',
    body: 'Connecting LLMs via MCP, automating webhooks in n8n, or calibrating real-world sensors and microcontrollers.',
    totalBars: 12,
    activeBars: 12,
  },
  {
    id: 'bt-f',
    title: 'Launch & Support',
    body: 'Smooth production rollout, clear documentation, and ongoing iteration.',
    cta: 'See capabilities',
  },
];

export const principles = [
  {
    num: '01 / 04',
    title: 'Clarity',
    body: 'Systems should be easy to understand — from clean database schemas to intuitive interfaces that need zero explanation.',
  },
  {
    num: '02 / 04',
    title: 'Precision',
    body: 'Regulatory workflows, biometric checks, and sensor filters leave zero room for guesswork or silent failures.',
  },
  {
    num: '03 / 04',
    title: 'Speed',
    body: 'Fast load times, indexed SQL queries, and < 15ms hardware loops respect the user’s time on every interaction.',
  },
  {
    num: '04 / 04',
    title: 'Ownership',
    body: 'From initial architecture and code to production deployment and patent filings, I take responsibility end to end.',
  },
];

export const faqs = [
  {
    q: 'What roles or projects are you currently open to?',
    a: 'I am currently working full-time as a Software Developer at Lumien-India and am open to impactful Software Engineering roles, AI/MCP systems work, and select full-stack or embedded collaborations.',
  },
  {
    q: 'What is your hands-on experience with AI & Model Context Protocol (MCP)?',
    a: 'During my AI Engineering internship at ARInspects (acquired by Tyler Technologies), I built MCP servers for deterministic LLM tool calling, connected models to local databases, and orchestrated webhook pipelines using n8n.',
  },
  {
    q: 'What kind of systems have you built at Lumien-India?',
    a: 'I develop enterprise cybercrime case management workflows aligned with i4C (Indian Cyber Crime Coordination Centre) regulations — including Confirm Related, Initiate Hold/Freeze, and Mark Not Related modules backed by REST APIs and SQL.',
  },
  {
    q: 'How do your electronics and embedded skills connect with software?',
    a: 'I build complete cyber-physical systems — such as my Raspberry Pi 3 Gesture-Controlled Projector (Python + IR sensors) and two sensor-driven hardware inventions — treating hardware telemetry and software UX as one unified system.',
  },
  {
    q: 'Are your two Indian Patents (IPR) officially published?',
    a: 'Yes. Both were filed in March 2025 under Marwadi University faculty mentorship and carry Published / IPR Filed status: Smart Rain Protection Device (App. No. 202521019339) and Adaptable Bicycle Parking Assistive Device (App. No. 202521019340).',
  },
  {
    q: 'How quickly do you respond to messages or interview requests?',
    a: 'I check email and LinkedIn daily and typically reply within one working day. You can reach me directly at sapraniv.v@gmail.com or via the 4-step inquiry form on the Contact page.',
  },
];

export const contactSteps = [
  {
    time: 'Within 24 hours',
    title: 'A direct reply from me',
    body: 'I review your role details or project scope personally and respond by email or phone.',
  },
  {
    time: 'The same week',
    title: 'A focused technical call',
    body: 'We walk through system requirements, architecture fit, timeline, and engineering expectations.',
  },
  {
    time: 'Right after',
    title: 'Clear plan or next steps',
    body: 'Whether onboarding into an engineering team or scoping a build, everything is laid out clearly.',
  },
];
