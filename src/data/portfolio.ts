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
  { value: 'Class 12 CBSE', detail: 'PCM + CS, SGRR Vasant Vihar' },
  { value: '146+ Reels', detail: 'Automated via PadhaiEngine' },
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
      'Windows-based pipeline built with Python, Remotion, Gemini, Google Flow, and faster-whisper to generate, render, and quality-check Class 12 Physics, Chemistry, and Maths educational reels end-to-end.',
    architecture: 'Python · Remotion · Gemini · Google Flow · faster-whisper',
    image: '/images/padhaiengine.jpg',
    metrics: [
      { label: 'Reels Rendered', value: '146+' },
      { label: 'Workflow', value: 'End-to-End' },
    ],
    stack: ['Python', 'Remotion', 'Gemini', 'Google Flow', 'faster-whisper'],
  },
  {
    id: 'fire-sensor',
    num: '02',
    category: 'Hardware & IoT',
    title: 'Electrostatic Forest-Fire Sensor',
    year: '2026',
    summary:
      'ESP32 DevKit V1 and JFET transistor-based early-warning forest-fire spark detector programmed in C++ with Blynk telemetry—built and pitched for school science and INSPIRE competitions.',
    architecture: 'ESP32 DevKit V1 · JFET Front-End · C++ · Blynk Cloud',
    image: '/images/fire-sensor.jpg',
    metrics: [
      { label: 'Platform', value: 'ESP32 + JFET' },
      { label: 'Telemetry', value: 'Blynk Live' },
    ],
    stack: ['ESP32 DevKit V1', 'JFET', 'C++', 'Arduino IDE', 'Blynk'],
  },
  {
    id: 'focus-guard-12',
    num: '03',
    category: 'Native Android App',
    title: 'focus guard 12',
    year: '2026',
    summary:
      'Custom Android application built in Android Studio focused on distraction-free study sessions and Class 12 exam discipline.',
    architecture: 'Android Studio · Native Mobile UI · Session Discipline Engine',
    image: '/images/focus-guard.jpg',
    metrics: [
      { label: 'Target', value: 'Class 12 Boards' },
      { label: 'Platform', value: 'Android' },
    ],
    stack: ['Android Studio', 'Kotlin / Java', 'Material', 'Focus Modes'],
  },
  {
    id: 'creative-media-lab',
    num: '04',
    category: 'Media, Games & AI Workflows',
    title: 'Creative Media & AI Lab',
    year: '2025–26',
    summary:
      'Multi-channel short-form video creator (YouTube/Instagram) covering woodcraft/nature art, GTA 6 gaming, and history storytelling (History Max), plus Python/Pygame arcade builds (Naitikgame) and custom AI workflows (Picster Art).',
    architecture: 'YouTube & Instagram · History Max · Naitikgame · Picster Art',
    image: '/images/creative-lab.jpg',
    metrics: [
      { label: 'Channels', value: 'Multi-Format' },
      { label: 'Arcade & AI', value: 'Pygame + Flow' },
    ],
    stack: ['Python', 'Pygame', 'FFmpeg', 'Picster Art', 'YouTube / IG'],
  },
];

export const ABOUT_ITEMS: CapabilityItem[] = [
  {
    id: 'academics-roadmap',
    num: '01',
    title: 'Academics & 2027 Roadmap',
    subtitle: 'Class 12 CBSE Science (PCM + CS) — SGRR Vasant Vihar, Dehradun',
    badge: '91.8% Class 10',
    description:
      'Currently completing Class 12 CBSE Science (PCM + CS) at Shri Guru Ram Rai Public School, Vasant Vihar, Dehradun after scoring 91.8% in Class 10 at Woodland School. Registered for JEE Main January 2027 and UCEED 2027 (Feb 1, 2027), targeting Computer Science & AI undergraduate programs in India and globally.',
    deliverables: [
      'Class 12 CBSE Science (PCM + CS) at SGRR Public School, Vasant Vihar',
      'JEE Main January 2027 & UCEED 2027 (February 1, 2027)',
      'Targeting CS & AI undergrad programs + Stipendium Hungaricum scholarship',
    ],
    stack: ['PCM + CS', 'JEE Main 2027', 'UCEED 2027', 'Stipendium Hungaricum'],
    views: {
      modeA: {
        tab: 'Current',
        heading: 'School & Exam Preparation',
        primaryLabel: 'Class 10 Score',
        primaryValue: '91.8%',
        secondaryLabel: 'Current Stream',
        secondaryValue: 'PCM + CS',
      },
      modeB: {
        tab: '2027 Targets',
        heading: 'Undergraduate & Global Tracks',
        primaryLabel: 'UCEED Date',
        primaryValue: 'Feb 1, 2027',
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
    subtitle: 'Wings Novobook V1, Windows automation & mobile dev kit',
    badge: 'Windows Lab',
    description:
      'Everything from PadhaiEngine video rendering to ESP32 firmware and Android builds runs on a lean, practical Windows setup tuned for speed and reliability.',
    deliverables: [
      'Wings Novobook V1 running Windows + PowerShell automation scripts',
      'VS Code, Arduino IDE, Android Studio, Remotion & FFmpeg',
      'Redmi 12 5G / Poco X7 for on-device testing & media capture',
      'Google AI Pro tools integrated into scripting and creative pipelines',
    ],
    stack: ['VS Code', 'Arduino IDE', 'Android Studio', 'PowerShell', 'Remotion', 'FFmpeg'],
    views: {
      modeA: {
        tab: 'Hardware',
        heading: 'Daily Compute & Devices',
        primaryLabel: 'Workstation',
        primaryValue: 'Novobook V1',
        secondaryLabel: 'Test Devices',
        secondaryValue: 'Redmi / Poco',
      },
      modeB: {
        tab: 'Software',
        heading: 'Core Build Toolchain',
        primaryLabel: 'Video Engine',
        primaryValue: 'Remotion',
        secondaryLabel: 'AI Suite',
        secondaryValue: 'Google AI Pro',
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
        tab: 'Running',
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
