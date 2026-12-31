export interface ProjectItem {
  id: string;
  num: string;
  category: string;
  title: string;
  year: string;
  summary: string;
  architecture: string;
  image: string;
  metrics: { label: string; value: string }[];
  stack: string[];
}

export interface CapabilityItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  deliverables: string[];
  stack: string[];
  views: {
    modeA: { tab: string; heading: string; primaryLabel: string; primaryValue: string; secondaryLabel: string; secondaryValue: string };
    modeB: { tab: string; heading: string; primaryLabel: string; primaryValue: string; secondaryLabel: string; secondaryValue: string };
  };
}

export const HERO_STATS = [
  { value: '100 / 100 QA', detail: 'LedgerGuard AI (53/53 checks)' },
  { value: '243 Items', detail: 'Logged via PadhaiEngine' },
  { value: '39 min', detail: '10 km Morning Run PB' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'padhai-engine',
    num: '01',
    category: 'Automated AI Pipeline',
    title: 'PadhaiEngine',
    year: '2026',
    summary:
      'High-level automated educational video pipeline concept combining Python, Remotion rendering, and multi-level AI QA to organize Class 12 Physics, Chemistry, and Maths revision reels end-to-end.',
    architecture: 'Python · Remotion · Multi-Level AI QA',
    image: '/images/padhaiengine.png',
    metrics: [
      { label: 'Logged Items', value: '243+' },
      { label: 'Breakdown', value: '146C · 51P · 46M' },
    ],
    stack: ['Python', 'Remotion', 'AI QA', 'FFmpeg'],
  },
  {
    id: 'ledgerguard-ai',
    num: '02',
    category: 'Autonomous AI Agent',
    title: 'LedgerGuard AI',
    year: '2026',
    summary:
      'Crash-proof, hallucination-guarded Accounts Receivable & Invoice Reconciliation Agent built with Future AGI Omega, Omega Memory, traceAI, and Agent Learning Kit for Future AGI Hacks Track 01.',
    architecture: 'TypeScript · Future AGI Omega · Omega Memory · traceAI',
    image: '/images/ledgerguard-waterfall.png',
    metrics: [
      { label: 'Adversarial QA', value: '100 / 100' },
      { label: 'Checks Passed', value: '53 / 53' },
    ],
    stack: ['TypeScript', 'Node.js', 'Omega Memory', 'traceAI', 'OpenTelemetry'],
  },
  {
    id: 'focus-guard-12',
    num: '03',
    category: 'Native Android App',
    title: 'focus guard 12',
    year: '2026',
    summary:
      'In-progress Android application designed around minimal, distraction-free study sessions and Class 12 exam discipline.',
    architecture: 'Android Studio · Minimal Focus UI · Study Discipline',
    image: '/images/focus-guard.png',
    metrics: [
      { label: 'Target', value: 'Class 12 Boards' },
      { label: 'Status', value: 'In Progress' },
    ],
    stack: ['Android Studio', 'Mobile UI', 'Focus Modes'],
  },
  {
    id: 'creative-media-lab',
    num: '04',
    category: 'Media & AI Workflows',
    title: 'Creative Media & AI Lab',
    year: '2025–26',
    summary:
      'Multi-channel short-form video experiments covering woodcraft/nature art, gaming shorts, history storytelling (History Max), and AI character consistency case studies.',
    architecture: 'Short-Form Video · History Max · AI Character Consistency',
    image: '/images/creative-lab.png',
    metrics: [
      { label: 'Channels', value: 'Multi-Format' },
      { label: 'Focus', value: 'AI Storytelling' },
    ],
    stack: ['Python', 'FFmpeg', 'Generative AI', 'YouTube / IG'],
  },
];

export const ABOUT_ITEMS: CapabilityItem[] = [
  {
    id: 'academics-roadmap',
    num: '01',
    title: 'Academics & 2027 Roadmap',
    subtitle: 'Class 12 CBSE Science (PCM + CS) — Dehradun',
    badge: '91.8% Class 10',
    description:
      'Completing Class 12 CBSE Science (PCM + CS) in Dehradun after scoring 91.8% in Class 10. Registered for JEE Main January 2027 and UCEED 2027, targeting Computer Science & AI undergraduate programs in India and globally.',
    deliverables: [
      'Class 12 CBSE Science (PCM + CS)',
      'JEE Main 2027 & UCEED 2027',
      'Targeting CS & AI undergraduate programs globally',
    ],
    stack: ['PCM + CS', 'JEE Main 2027', 'UCEED 2027', 'CS & AI'],
    views: {
      modeA: {
        tab: 'Current',
        heading: 'Academic Focus',
        primaryLabel: 'Class 10 Score',
        primaryValue: '91.8%',
        secondaryLabel: 'Current Stream',
        secondaryValue: 'PCM + CS',
      },
      modeB: {
        tab: '2027 Targets',
        heading: 'Undergraduate & Global Tracks',
        primaryLabel: 'Exams',
        primaryValue: 'JEE & UCEED',
        secondaryLabel: 'Focus Major',
        secondaryValue: 'CS & AI',
      },
    },
  },
  {
    id: 'competitions-leadership',
    num: '02',
    title: 'Competitions & Leadership',
    subtitle: 'AI Quest 2026 ranker, MUN delegate & event architect',
    badge: 'Rank #25',
    description:
      'Earned 25th rank at AI Quest 2026 hosted by Graphic Era University, represented as a Lok Sabha delegate at NVIMUN 2.0 (SGRR University), authored the gamified freshers’ event proposal Zero Merge, and completed Outskill’s AI For Business Leaders Bootcamp.',
    deliverables: [
      '25th Rank at AI Quest 2026 (Graphic Era University)',
      'Lok Sabha Delegate at NVIMUN 2.0 (SGRR University)',
      'Authored Zero Merge — gamified freshers’ event proposal',
      'Completed Outskill’s AI For Business Leaders Bootcamp',
    ],
    stack: ['AI Quest 2026', 'NVIMUN 2.0', 'Zero Merge', 'Outskill Bootcamp'],
    views: {
      modeA: {
        tab: 'Highlights',
        heading: 'Competitive Recognition',
        primaryLabel: 'AI Quest 2026',
        primaryValue: '25th Rank',
        secondaryLabel: 'NVIMUN 2.0',
        secondaryValue: 'Lok Sabha',
      },
      modeB: {
        tab: 'Initiatives',
        heading: 'Leadership & Programs',
        primaryLabel: 'Event Proposal',
        primaryValue: 'Zero Merge',
        secondaryLabel: 'Certification',
        secondaryValue: 'Outskill AI',
      },
    },
  },
  {
    id: 'daily-stack',
    num: '03',
    title: 'Daily Stack & Setup',
    subtitle: 'Lean Windows automation & local AI workflow',
    badge: 'Local AI Lab',
    description:
      'From automated video rendering and TypeScript agent builds to quantized local GGUF LLM/VLM experiments, everything runs on a practical Windows development setup tuned for reliability.',
    deliverables: [
      'TypeScript, Python, Node.js, React & Three.js',
      'OpenTelemetry / traceAI observability & automated QA',
      'Local quantized GGUF LLMs/VLMs on standard consumer hardware',
      'VS Code, Android Studio, Remotion & FFmpeg',
    ],
    stack: ['TypeScript', 'Python', 'React', 'Remotion', 'FFmpeg', 'Local AI'],
    views: {
      modeA: {
        tab: 'Core',
        heading: 'Engineering Stack',
        primaryLabel: 'Agents',
        primaryValue: 'Omega / traceAI',
        secondaryLabel: 'Frontend',
        secondaryValue: 'React / Three.js',
      },
      modeB: {
        tab: 'Tooling',
        heading: 'Automation & Media',
        primaryLabel: 'Video Engine',
        primaryValue: 'Remotion',
        secondaryLabel: 'Inference',
        secondaryValue: 'Local GGUF',
      },
    },
  },
  {
    id: 'beyond-screen',
    num: '04',
    title: 'Beyond the Screen',
    subtitle: 'Dedicated 10 km morning runner & endurance athlete',
    badge: '39 min PB',
    description:
      'Discipline outside the editor matters as much as code quality. Regular 10 km morning runs across Dehradun with a 39-minute personal best, alongside virtual marathon and cyclothon finishes.',
    deliverables: [
      '10 km morning runner in Dehradun (45–50 min regular pace)',
      'Personal best of 39 minutes for 10 km',
      'Virtual marathon and cyclothon finisher',
    ],
    stack: ['10 km Running', 'Virtual Marathon', 'Cyclothon', 'Dehradun'],
    views: {
      modeA: {
        tab: 'Run',
        heading: 'Dehradun Morning Runs',
        primaryLabel: '10 km PB',
        primaryValue: '39 min',
        secondaryLabel: 'Average Pace',
        secondaryValue: '45–50 min',
      },
      modeB: {
        tab: 'Events',
        heading: 'Endurance Milestones',
        primaryLabel: 'Marathons',
        primaryValue: 'Finisher',
        secondaryLabel: 'Cycling',
        secondaryValue: 'Cyclothon',
      },
    },
  },
];
