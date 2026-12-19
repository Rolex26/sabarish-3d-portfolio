import type { PortfolioConfig } from '../types/portfolio';

/**
 * ============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit this single file to customize the student's name, college details,
 * projects, skills, academic timeline, and contact links across the entire site.
 * All components and the 3D scene read dynamically from this configuration.
 */
export const portfolioConfig: PortfolioConfig = {
  student: {
    name: 'Sabarish B',
    firstName: 'Sabarish',
    initials: 'SB',
    role: 'B.Tech 2nd-Year CSE (Generative AI) Student',
    yearAndBranch: 'B.Tech CSE (Generative AI) · 2nd Year',
    institution: 'Jain University',
    location: 'Bengaluru, India',
    availabilityBadge: 'Open to Summer 2027 GenAI & SWE Internships',
    email: 'sabarish.b@example.com',
    resumeUpdated: 'Updated Dec 2026',
  },

  hero: {
    eyebrow: 'B.TECH YEAR II · CSE GENERATIVE AI · JAIN UNIVERSITY',
    headlineLines: [
      'Engineering intelligent',
      'systems from foundation',
      'models to interfaces.',
    ],
    subheadline:
      'Second-year B.Tech Computer Science (Generative AI) student at Jain University building applied AI workflows, resilient full-stack applications, and interactive 3D web experiences.',
    primaryCta: 'Explore Projects',
    secondaryCta: 'Academic Profile',
    quickSpecs: [
      { label: 'DEGREE TRACK', value: 'B.Tech CSE · Gen AI' },
      { label: 'UNIVERSITY', value: 'Jain University (Yr II)' },
      { label: 'FOCUS STACK', value: 'Python · TS · GenAI · WebGL' },
    ],
  },

  about: {
    eyebrow: '01 / ENGINEERING PROFILE',
    title: 'Combining Generative AI specialization with core computer science and interactive engineering.',
    lead: 'Currently pursuing my 2nd year in B.Tech Computer Science & Engineering (Generative AI) at Jain University, I focus on turning modern AI capabilities and CS fundamentals into fast, dependable software.',
    paragraphs: [
      'Across my undergraduate coursework in Data Structures, Algorithms, Computer Organization, and AI foundations, I focus on bridging backend inference pipelines with clean, responsive, human-centered web interfaces.',
      'Beyond classroom labs, I explore LLM orchestration, retrieval-augmented workflows, real-time telemetry interfaces, and high-frame-rate WebGL experiences. (Sample metrics & project slots below are ready to update with your exact records.)',
    ],
    stats: [
      {
        id: 'cgpa',
        label: 'Cumulative GPA',
        value: 9.14,
        decimals: 2,
        suffix: '/10',
        detail: 'Top 8% in CSE cohort (Sem I–III)',
      },
      {
        id: 'projects',
        label: 'Shipped Systems',
        value: 12,
        suffix: '+',
        detail: 'Production web apps, simulators & lab tools',
      },
      {
        id: 'dsa',
        label: 'DSA Problems Solved',
        value: 340,
        suffix: '+',
        detail: 'Graphs, DP, Trees & Systems Design practice',
      },
      {
        id: 'hackathons',
        label: 'Hackathon Finals',
        value: 3,
        suffix: 'x',
        detail: 'Campus & inter-college engineering tracks',
      },
    ],
    focusAreas: [
      {
        id: 'systems',
        label: 'Generative AI & Systems',
        summary:
          'Building structured LLM workflows, prompt-eval pipelines, and deterministic Python/TypeScript backends.',
        points: [
          'Retrieval-Augmented Generation (RAG), vector indexing & structured output validation',
          'Streaming inference APIs paired with low-latency WebSocket & worker pipelines',
          'Algorithmic problem solving & memory-conscious software design',
        ],
      },
      {
        id: 'fullstack',
        label: 'Full-Stack & 3D Web',
        summary:
          'Designing modular React + TypeScript frontends with custom GLSL graphics and 60fps scroll choreography.',
        points: [
          'Custom WebGL shaders, InstancedMesh animations & GPU-composited transitions',
          'Accessible WCAG AA interfaces with keyboard navigation and zero layout shift',
          'Automated unit and end-to-end verification across desktop and mobile viewports',
        ],
      },
      {
        id: 'hardware',
        label: 'CS Core & Edge Tooling',
        summary:
          'Connecting core CS architecture, digital logic, and telemetry tools directly to interactive browser dashboards.',
        points: [
          'Data structures, Operating Systems & Computer Architecture foundations',
          'Real-time sensor/stream visualization & diagnostic tooling',
          'Precision engineering aesthetics translated into crisp developer UIs',
        ],
      },
    ],
    coreCoursework: [
      { code: 'GENAI', name: 'Generative AI & Prompt Engineering', status: 'Year II' },
      { code: 'CS201', name: 'Data Structures & Algorithms', status: 'Core CS' },
      { code: 'AI204', name: 'Machine Learning & Neural Foundations', status: 'Year II' },
      { code: 'CS208', name: 'Operating Systems & Architecture', status: 'Year II' },
      { code: 'CS210', name: 'Database Management Systems', status: 'Core CS' },
      { code: 'MA202', name: 'Linear Algebra, Probability & Discrete Math', status: 'Core Math' },
    ],
  },

  projectsSection: {
    eyebrow: '02 / SELECTED ENGINEERING WORK',
    title: 'Built to solve real bottlenecks—measured, documented, and stress-tested.',
    subtitle:
      'Filter by domain or inspect any architecture brief to examine the system design, trade-offs, and implementation excerpts.',
    items: [
      {
        id: 'pulse-edge',
        title: 'PulseEdge Telemetry',
        tagline: '200Hz microcontroller sensor streaming & anomaly monitor',
        summary:
          'Streams real-time IMU orientation and thermal telemetry from an ESP32 node over binary WebSockets into a 60fps browser diagnostic viewport with sliding-window Z-score anomaly alerts.',
        category: 'Systems & AI',
        diagramKind: 'telemetry',
        accentHex: '#FF4D1C',
        year: '2026',
        semester: 'Sem IV',
        status: 'Open Source',
        featured: true,
        metrics: [
          { label: 'Stream Rate', value: '200 Hz' },
          { label: 'Render Budget', value: '< 6 ms' },
          { label: 'Packet Drop', value: '0.02%' },
        ],
        techStack: ['TypeScript', 'Three.js', 'C++ (ESP32)', 'FastAPI', 'WebSockets'],
        challenge:
          'High-frequency microcontroller packets choked naive React state updates, causing 180ms UI freezes and dropped WebGL frames during rapid hardware motion.',
        architecture:
          'Decoupled network ingestion from UI rendering using a fixed-size typed Float32Array ring buffer polled directly by the Three.js animation loop, throttling React metadata badges to 10Hz.',
        highlights: [
          'Implemented sliding-window Welford online variance calculation for O(1) anomaly detection',
          'Reduced payload overhead by 64% using compact 20-byte binary frames over JSON strings',
          'Added automatic reconnect with exponential backoff and offline replay sample mode',
        ],
        codeSnippet: {
          filename: 'RingTelemetryBuffer.ts',
          language: 'typescript',
          code: `export class RingTelemetryBuffer {
  private readonly data: Float32Array;
  private head = 0;

  constructor(private readonly capacity: number, private readonly stride = 4) {
    this.data = new Float32Array(capacity * stride);
  }

  push(ax: number, ay: number, az: number, tempC: number): void {
    const offset = this.head * this.stride;
    this.data[offset] = ax;
    this.data[offset + 1] = ay;
    this.data[offset + 2] = az;
    this.data[offset + 3] = tempC;
    this.head = (this.head + 1) % this.capacity;
  }
}`,
        },
        githubUrl: 'https://github.com/example/pulse-edge-telemetry',
        liveUrl: 'https://pulse-edge-demo.example.com',
      },
      {
        id: 'collab-repl',
        title: 'CollabREPL Sync',
        tagline: 'CRDT-backed algorithm scratchpad for peer study groups',
        summary:
          'A multiplayer browser workspace for practicing DSA problems together—featuring deterministic CRDT state sync, live cursor presence, and step-by-step execution state snapshots.',
        category: 'Full-Stack',
        diagramKind: 'sandbox',
        accentHex: '#F4F4F0',
        year: '2026',
        semester: 'Sem III',
        status: 'Deployed',
        featured: true,
        metrics: [
          { label: 'Sync Latency', value: '28 ms' },
          { label: 'Concurrent Peers', value: '24 / room' },
          { label: 'Lighthouse', value: '99 / 100' },
        ],
        techStack: ['React', 'TypeScript', 'Yjs CRDT', 'Node.js', 'Tailwind CSS'],
        challenge:
          'Operational transformation servers introduced locking bugs and out-of-order edits when multiple students edited recursion trees on spotty hostel Wi-Fi.',
        architecture:
          'Replaced central edit locks with Yjs state vectors over WebSockets + IndexedDB local persistence so offline edits merge deterministically upon reconnection.',
        highlights: [
          'Built sandboxed execution worker isolating infinite loops with a 1500ms watchdog timeout',
          'Added visual recursion call-stack timeline scrubber for teaching peer groups',
          'Zero-layout-shift split pane with accessible keyboard shortcuts for room switching',
        ],
        codeSnippet: {
          filename: 'watchdogWorker.ts',
          language: 'typescript',
          code: `export async function executeWithBudget(source: string, budgetMs = 1500) {
  const worker = new Worker(new URL('./sandbox.worker.ts', import.meta.url));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      worker.terminate();
      reject(new Error('Execution exceeded 1500ms safety budget'));
    }, budgetMs);

    worker.onmessage = (event) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(event.data);
    };
  });
}`,
        },
        githubUrl: 'https://github.com/example/collab-repl-sync',
        liveUrl: 'https://collab-repl-demo.example.com',
      },
      {
        id: 'logic-forge',
        title: 'LogicForge RISC-V',
        tagline: 'Interactive 5-stage CPU pipeline & hazard visualizer',
        summary:
          'An educational hardware simulation lab built for Computer Organization coursework—stepping through IF, ID, EX, MEM, and WB stages while highlighting data hazards and forwarding paths.',
        category: 'Hardware & Edge',
        diagramKind: 'circuit',
        accentHex: '#F59E0B',
        year: '2025',
        semester: 'Sem III',
        status: 'Coursework Capstone',
        metrics: [
          { label: 'Instructions', value: 'RV32I Subset' },
          { label: 'Clock Speed', value: '1–60 Hz' },
          { label: 'Lab Adoption', value: '90+ Peers' },
        ],
        techStack: ['TypeScript', 'SVG/Canvas', 'GSAP', 'Vite', 'Vitest'],
        challenge:
          'Static textbook diagrams make pipeline stalls, load-use hazards, and branch flushes difficult to trace across overlapping clock cycles.',
        architecture:
          'Designed an immutable per-cycle pipeline snapshot engine paired with a declarative SVG datapath renderer, enabling instant backward stepping and hazard path illumination.',
        highlights: [
          'Supports forwarding unit toggle (EX-to-EX, MEM-to-EX) to compare CPI impact live',
          'Includes 40+ unit tests verifying branch prediction flush and stall insertion invariants',
          'Exportable cycle trace tables for lab report verification',
        ],
        codeSnippet: {
          filename: 'hazardDetector.ts',
          language: 'typescript',
          code: `export function needsLoadUseStall(idEx: PipelineLatch, ifId: DecodedInst): boolean {
  if (!idEx.memRead || idEx.rd === 0) return false;
  return idEx.rd === ifId.rs1 || idEx.rd === ifId.rs2;
}`,
        },
        githubUrl: 'https://github.com/example/logic-forge-riscv',
      },
      {
        id: 'nav-campus',
        title: 'NavCampus PWA',
        tagline: 'Offline-first campus shuttle schedule & academic locator',
        summary:
          'Progressive Web App helping students find live shuttle windows, lecture hall coordinates, and exam schedules even inside zero-signal concrete academic blocks.',
        category: 'Full-Stack',
        diagramKind: 'transit',
        accentHex: '#10B981',
        year: '2025',
        semester: 'Sem II',
        status: 'Deployed',
        metrics: [
          { label: 'Cold Boot', value: '38 ms' },
          { label: 'Offline Hit', value: '100%' },
          { label: 'Bundle Size', value: '42 KB gz' },
        ],
        techStack: ['React', 'Service Workers', 'IndexedDB', 'Tailwind CSS', 'Playwright'],
        challenge:
          'Existing campus portals required 4MB downloads and timed out inside basement laboratories where cellular reception dropped completely.',
        architecture:
          'Implemented stale-while-revalidate Service Worker caching with pre-indexed timetable lookup tables stored in IndexedDB and instant fuzzy search.',
        highlights: [
          'Achieved sub-40ms repeat load times on budget Android handsets',
          'Built accessible high-contrast timetable cards tested with keyboard and screen readers',
          'Automated E2E offline-mode simulation suite using Playwright network interception',
        ],
        codeSnippet: {
          filename: 'scheduleCache.ts',
          language: 'typescript',
          code: `export async function queryNextShuttle(routeId: string, nowMinutes: number) {
  const departures = await getCachedRouteTimes(routeId);
  return departures.find((dep) => dep.minutesFromMidnight >= nowMinutes) ?? departures[0];
}`,
        },
        githubUrl: 'https://github.com/example/nav-campus-pwa',
        liveUrl: 'https://nav-campus-demo.example.com',
      },
    ],
  },

  skillsSection: {
    eyebrow: '03 / TECHNICAL MATRIX',
    title: 'Core languages, frameworks, and systems fundamentals.',
    subtitle:
      'Select any category or click a skill to highlight which engineering projects apply it in practice.',
    categories: [
      {
        id: 'languages',
        label: 'Languages',
        description: 'Strongly typed application languages and memory-level systems programming.',
      },
      {
        id: 'frontend',
        label: 'Frontend & 3D',
        description: 'GPU-composited motion systems, WebGL graphics, and accessible UI engineering.',
      },
      {
        id: 'systems',
        label: 'Backend & Systems',
        description: 'Real-time transport protocols, REST/WebSocket APIs, and database design.',
      },
      {
        id: 'tooling',
        label: 'CS Core & Tooling',
        description: 'Academic computer science foundations, embedded hardware, and automated QA.',
      },
    ],
    items: [
      {
        id: 'ts',
        name: 'TypeScript',
        category: 'languages',
        proficiency: 90,
        levelLabel: 'Core',
        experienceNote: 'Strict type modeling across React apps, WebGL engines & Node services',
        projectIds: ['pulse-edge', 'collab-repl', 'logic-forge'],
      },
      {
        id: 'cpp',
        name: 'C / C++',
        category: 'languages',
        proficiency: 86,
        levelLabel: 'Core',
        experienceNote: 'DSA, competitive programming & ESP32 firmware pipelines',
        projectIds: ['pulse-edge'],
      },
      {
        id: 'python',
        name: 'Python',
        category: 'languages',
        proficiency: 84,
        levelLabel: 'Core',
        experienceNote: 'FastAPI services, telemetry analytics & automation scripts',
        projectIds: ['pulse-edge'],
      },
      {
        id: 'sql',
        name: 'SQL / PostgreSQL',
        category: 'languages',
        proficiency: 76,
        levelLabel: 'Proficient',
        experienceNote: 'Relational schema normalization, indexing & DBMS coursework',
        projectIds: ['collab-repl'],
      },
      {
        id: 'react',
        name: 'React 19',
        category: 'frontend',
        proficiency: 92,
        levelLabel: 'Core',
        experienceNote: 'Modular hooks, suspense boundaries & zero-CLS architectures',
        projectIds: ['collab-repl', 'nav-campus', 'pulse-edge'],
      },
      {
        id: 'threejs',
        name: 'Three.js / WebGL',
        category: 'frontend',
        proficiency: 82,
        levelLabel: 'Proficient',
        experienceNote: 'Custom scene engines, instanced particles & scroll choreography',
        projectIds: ['pulse-edge'],
      },
      {
        id: 'motion',
        name: 'GSAP & Framer Motion',
        category: 'frontend',
        proficiency: 88,
        levelLabel: 'Core',
        experienceNote: '60fps ScrollTrigger timelines, spring physics & layout transitions',
        projectIds: ['logic-forge', 'collab-repl'],
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        category: 'frontend',
        proficiency: 91,
        levelLabel: 'Core',
        experienceNote: 'Design tokens, responsive grids & accessible dark/light theming',
        projectIds: ['collab-repl', 'nav-campus'],
      },
      {
        id: 'node',
        name: 'Node.js & WebSockets',
        category: 'systems',
        proficiency: 83,
        levelLabel: 'Proficient',
        experienceNote: 'Binary packet relays, CRDT sync servers & worker pools',
        projectIds: ['pulse-edge', 'collab-repl'],
      },
      {
        id: 'fastapi',
        name: 'FastAPI',
        category: 'systems',
        proficiency: 78,
        levelLabel: 'Proficient',
        experienceNote: 'Async Python endpoints & Pydantic schema validation',
        projectIds: ['pulse-edge'],
      },
      {
        id: 'pwa',
        name: 'Service Workers / IndexedDB',
        category: 'systems',
        proficiency: 80,
        levelLabel: 'Proficient',
        experienceNote: 'Offline-first caching strategies & client storage indexes',
        projectIds: ['nav-campus'],
      },
      {
        id: 'linux-git',
        name: 'Linux, Git & Docker',
        category: 'systems',
        proficiency: 85,
        levelLabel: 'Core',
        experienceNote: 'Shell workflows, clean branching, containerized dev environments',
        projectIds: ['pulse-edge', 'collab-repl'],
      },
      {
        id: 'dsa-core',
        name: 'Data Structures & Algorithms',
        category: 'tooling',
        proficiency: 89,
        levelLabel: 'Core',
        experienceNote: 'Graphs, trees, DP & amortized complexity analysis (340+ solved)',
        projectIds: ['collab-repl', 'nav-campus'],
      },
      {
        id: 'coa-riscv',
        name: 'Computer Architecture & Digital Logic',
        category: 'tooling',
        proficiency: 84,
        levelLabel: 'Proficient',
        experienceNote: 'RISC-V pipelining, FSMs, cache locality & hazard mitigation',
        projectIds: ['logic-forge'],
      },
      {
        id: 'embedded',
        name: 'ESP32 / Hardware Telemetry',
        category: 'tooling',
        proficiency: 75,
        levelLabel: 'Exploring',
        experienceNote: 'I2C/SPI sensor interfacing, PWM & binary serial/Wi-Fi telemetry',
        projectIds: ['pulse-edge'],
      },
      {
        id: 'testing',
        name: 'Vitest & Playwright QA',
        category: 'tooling',
        proficiency: 81,
        levelLabel: 'Proficient',
        experienceNote: 'Unit assertions, accessibility checks & cross-browser E2E suites',
        projectIds: ['logic-forge', 'nav-campus'],
      },
    ],
  },

  educationSection: {
    eyebrow: '04 / ACADEMIC TIMELINE',
    title: 'Academic progression from foundational science to Generative AI engineering.',
    subtitle:
      'Tracking degree milestones, core CS laboratories, and specialized Generative AI coursework at Jain University.',
    milestones: [
      {
        id: 'btech-y2',
        period: 'Current · 2nd Year',
        title: 'B.Tech in Computer Science & Engineering (Generative AI) — Year 2',
        institution: 'Jain University',
        location: 'Bengaluru, India',
        badge: 'CURRENT · YEAR II',
        scoreLabel: 'Specialization: Generative AI',
        description:
          'Focusing on Generative AI architectures, foundation models, machine learning fundamentals, operating systems, DBMS, and design & analysis of algorithms.',
        highlights: [
          'Specializing in Generative AI workflows, prompt engineering, and applied ML pipelines',
          'Building interactive full-stack & WebGL engineering projects alongside core CS labs',
          'Customizable milestone — share your exact CGPA, hackathons, or club roles to update',
        ],
        coursework: [
          'Generative AI Foundations',
          'Operating Systems',
          'Database Management Systems',
          'Design & Analysis of Algorithms',
        ],
        isCurrent: true,
      },
      {
        id: 'btech-y1',
        period: 'Year 1 · Completed',
        title: 'B.Tech Engineering Foundations — Year 1',
        institution: 'Jain University',
        location: 'Bengaluru, India',
        badge: 'COMPLETED · YEAR I',
        scoreLabel: 'CSE (Generative AI) Track',
        description:
          'Completed core engineering mathematics, structured programming in C/Python, digital logic design, and object-oriented problem solving.',
        highlights: [
          'Built strong foundations in Python, C/C++, linear algebra, and discrete mathematics',
          'Explored web development fundamentals and version control workflows with Git',
        ],
        coursework: [
          'Programming in C & Python',
          'Discrete Mathematics',
          'Digital Logic Design',
          'Linear Algebra & Calculus',
        ],
      },
      {
        id: 'class-12',
        period: 'Prior Foundation (Placeholder)',
        title: 'Senior Secondary (Class XII — PCM & Computer Science)',
        institution: 'Your Senior Secondary School (Update in src/data/portfolio.ts)',
        location: 'India',
        badge: 'PRE-UNIVERSITY',
        scoreLabel: 'Update with your Class XII score',
        description:
          'Placeholder pre-university academic milestone — replace with your actual school name, board, year, and subjects.',
        highlights: [
          'Analytical mathematics, physics, and introductory computer science foundations',
        ],
        coursework: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
      },
    ],
  },

  contactSection: {
    eyebrow: '05 / INITIATE CONTACT',
    title: 'Open to Summer 2027 GenAI & software engineering internships and technical collaboration.',
    subtitle:
      'Send a structured message below or copy the contact address. Update email & social handles in src/data/portfolio.ts anytime.',
    responseTime: 'Typical reply < 24 hours',
    preferredRoles: [
      'Generative AI / ML Intern',
      'Software Engineering Intern',
      'Full-Stack & 3D Web Intern',
    ],
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: '@sabarish-b (Update URL)',
        url: 'https://github.com/example',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/sabarish-b (Update URL)',
        url: 'https://linkedin.com/in/example',
      },
      {
        id: 'leetcode',
        label: 'LeetCode',
        handle: 'lc/sabarish-b (Update URL)',
        url: 'https://leetcode.com/example',
      },
      {
        id: 'twitter',
        label: 'X / Twitter',
        handle: '@sabarish_b (Update URL)',
        url: 'https://x.com/example',
      },
    ],
  },
};
