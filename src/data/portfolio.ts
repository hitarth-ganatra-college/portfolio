export type SkillCategory = "ai" | "frontend" | "backend" | "data" | "infra";

export interface SkillNode {
  id: string;
  label: string;
  shortLabel?: string;
  category: SkillCategory;
  summary: string;
  /** Percentage coordinates (0-100) positioned inside the brain neural graph */
  x: number;
  y: number;
  /** Connected skill IDs rendered as synaptic edges */
  connections: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  period: string;
  status: "Completed" | "Active" | "Placeholder";
  category: "Agentic AI" | "Full-Stack" | "Mobile & AI" | "ML & Data" | "Automation";
  problem: string;
  solution: string;
  outcomes: string[];
  accentMetric: string;
  /** Concise recruiter-facing value summary shown on cards & detail view */
  whatIBring: string;
  skillIds: string[];
  /** External live site or interactive demo URL (optional until deployed) */
  liveUrl?: string;
  /** Source repository URL (optional until public) */
  repoUrl?: string;
  /** Optional custom cover/gallery image URLs (defaults to interactive architecture slides) */
  galleryImages?: string[];
  isPlaceholder?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
  skillIds: string[];
  isPlaceholder?: boolean;
}

export interface BadgeItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  kind: "Scholarship" | "Certification" | "Hackathon" | "Writing";
  description: string;
  credentialUrl?: string;
  isPlaceholder?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  note?: string;
}

export const CATEGORY_META: Record<
  SkillCategory,
  { label: string; badgeClass: string; dotColor: string }
> = {
  ai: {
    label: "Agentic AI & ML",
    badgeClass: "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]",
    dotColor: "var(--accent)",
  },
  frontend: {
    label: "Mobile & Frontend",
    badgeClass: "border-emerald-600/30 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400",
    dotColor: "#10b981",
  },
  backend: {
    label: "Backend & Realtime",
    badgeClass: "border-sky-600/30 bg-sky-600/10 text-sky-700 dark:text-sky-400",
    dotColor: "#0ea5e9",
  },
  data: {
    label: "Databases & Search",
    badgeClass: "border-amber-700/30 bg-amber-700/10 text-amber-800 dark:text-amber-300",
    dotColor: "#d97706",
  },
  infra: {
    label: "DevOps & Tooling",
    badgeClass: "border-stone-500/30 bg-stone-500/10 text-[var(--text-secondary)]",
    dotColor: "#78716c",
  },
};

export const PROFILE = {
  name: "Hitarth Ganatra",
  shortName: "Hitarth",
  location: "Ahmedabad, India",
  email: "hitarthganatra@gmail.com",
  phone: "+91 97144 44702",
  roles: [
    "Agentic AI Engineer",
    "Full-Stack Developer",
    "Data & ML Engineer",
    "Product Designer",
  ],
  headlineIntro: "Hello there, I'm Hitarth.",
  valueStatement:
    "I design and ship multi-agent AI workflows, low-latency backends, and cross-platform apps that eliminate repetitive human effort.",
  proofPills: [
    "LangGraph + RAG Systems",
    "9.54 BCA CGPA · MCA @ Nirma",
    "2+ End-to-End Products Shipped",
  ],
  aboutStory: [
    "I'm someone who started out fascinated by colors, creativity, and making things look good. Over time, that curiosity pulled me deeper into understanding how things actually work, and I found just as much joy in building the logic behind an experience as designing the experience itself.",
    "Outside the code editor, you'll probably find me playing table tennis, getting a little too competitive over chess, catching streams, or losing track of time in a game. I enjoy challenges, experimenting with ideas, and figuring things out along the way.",
    "Whether it's experimenting with a new idea, solving a tricky problem, or polishing the smallest details, I enjoy the process of making things better. For me, learning never really stops, and neither does the urge to build something interesting ❤️.",
  ],
  socials: [
    {
      label: "GitHub",
      handle: "@hitarth-ganatra-college",
      url: "https://github.com/hitarth-ganatra-college",
    },
    {
      label: "LinkedIn",
      handle: "@hitarth-ganatra",
      url: "https://www.linkedin.com/in/hitarth-ganatra-bb9704303/",
    },
    {
      label: "Dev.to",
      handle: "@hitarth_ganatra",
      url: "https://dev.to/",
    },
  ],
};

/**
 * Editable Neural Skill Graph
 * Coordinates (x, y) map onto a 100x100 brain silhouette canvas.
 * Clicking any node filters matching Projects and Experiences automatically.
 */
export const SKILLS: SkillNode[] = [
  {
    id: "langgraph",
    label: "LangGraph",
    category: "ai",
    summary: "Stateful multi-agent graphs, conditional routing, reflection loops, and tool-calling pipelines.",
    x: 31,
    y: 35,
    connections: ["langchain", "rag", "python", "fastapi", "websockets"],
  },
  {
    id: "langchain",
    label: "LangChain",
    category: "ai",
    summary: "Composable LLM chains, structured output parsing, and prompt orchestration.",
    x: 24,
    y: 50,
    connections: ["langgraph", "rag", "python"],
  },
  {
    id: "rag",
    label: "RAG & Embeddings",
    shortLabel: "RAG",
    category: "ai",
    summary: "Chainful retrieval pipelines, vector embeddings, and context grounding for tasks and SQL.",
    x: 37,
    y: 23,
    connections: ["langgraph", "langchain", "postgresql", "mongodb"],
  },
  {
    id: "python",
    label: "Python",
    category: "backend",
    summary: "Primary language for AI agents, FastAPI microservices, Django backends, and Pandas analytics.",
    x: 47,
    y: 35,
    connections: ["langgraph", "fastapi", "postgresql", "websockets"],
  },
  {
    id: "fastapi",
    label: "FastAPI",
    category: "backend",
    summary: "High-throughput async REST APIs, Pydantic validation, and distributed AI service boundaries.",
    x: 52,
    y: 51,
    connections: ["python", "langgraph", "postgresql", "docker", "websockets"],
  },
  {
    id: "websockets",
    label: "WebSockets & WebRTC",
    shortLabel: "Realtime",
    category: "backend",
    summary: "Low-latency bi-directional streaming layers for voice-enabled AI agent systems.",
    x: 38,
    y: 55,
    connections: ["python", "fastapi", "langgraph", "react"],
  },
  {
    id: "flutter",
    label: "Flutter & Dart",
    shortLabel: "Flutter",
    category: "frontend",
    summary: "Offline-first cross-platform mobile apps with local SQLite persistence and smooth motion.",
    x: 66,
    y: 32,
    connections: ["nodejs", "mongodb", "sqlite", "docker"],
  },
  {
    id: "react",
    label: "React & TypeScript",
    shortLabel: "React",
    category: "frontend",
    summary: "Interactive web interfaces, visual data analytics dashboards, and Three.js/Motion experiences.",
    x: 73,
    y: 46,
    connections: ["typescript", "fastapi", "nodejs", "websockets"],
  },
  {
    id: "typescript",
    label: "TypeScript / JS",
    shortLabel: "TS / JS",
    category: "frontend",
    summary: "End-to-end type safety across React clients and Node.js/Express backends.",
    x: 75,
    y: 60,
    connections: ["react", "nodejs"],
  },
  {
    id: "nodejs",
    label: "Node.js & Express",
    shortLabel: "Node.js",
    category: "backend",
    summary: "Sync APIs, background automation services, and REST integrations.",
    x: 63,
    y: 57,
    connections: ["flutter", "react", "typescript", "mongodb"],
  },
  {
    id: "postgresql",
    label: "PostgreSQL",
    category: "data",
    summary: "Multi-table relational schemas powering NL-to-SQL query generation and analytics.",
    x: 47,
    y: 70,
    connections: ["python", "fastapi", "rag", "sqlite"],
  },
  {
    id: "mongodb",
    label: "MongoDB & Redis",
    shortLabel: "MongoDB",
    category: "data",
    summary: "Cloud document sync for offline-first mobile ecosystems and fast session caching.",
    x: 59,
    y: 72,
    connections: ["flutter", "nodejs", "rag", "sqlite"],
  },
  {
    id: "sqlite",
    label: "SQLite",
    category: "data",
    summary: "Local-first embedded storage for zero-latency mobile workflows and sandboxed queries.",
    x: 36,
    y: 70,
    connections: ["flutter", "postgresql", "mongodb"],
  },
  {
    id: "docker",
    label: "Docker & CI/CD",
    shortLabel: "Docker / CI",
    category: "infra",
    summary: "Containerized services, Linux CLI automation, and GitHub Actions deployment pipelines.",
    x: 55,
    y: 24,
    connections: ["fastapi", "flutter", "python"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "multi-tts-studio",
    title: "Multi-TTS Studio — Conversational Voice Mixing Dashboard",
    tagline:
      "Unified dashboard connecting Kokoro, Chatterbox, ElevenLabs, and more to compose multi-model conversational flows.",
    period: "2026",
    status: "Completed",
    category: "Full-Stack",
    problem:
      "Single-provider TTS tools restrict creators to one voice engine and isolated short prompts rather than expressive, multi-speaker conversations.",
    solution:
      "Built a unified integration dashboard bridging Kokoro, Chatterbox, ElevenLabs, and additional TTS services—letting users script dialogue, tune emotion, tone, and speed per segment, and merge 2+ models and voice types into one seamless conversational flow.",
    outcomes: [
      "Integrated multiple open-source and cloud TTS engines (Kokoro, Chatterbox, ElevenLabs) under one simple control plane.",
      "Added fine-grained controls for text, emotion, tone, and speed across individual dialogue segments.",
      "Enabled merging 2 or more voice models and speaker types into continuous long-form conversational audio.",
    ],
    accentMetric: "Multi-Model Voice Flow",
    whatIBring:
      "Simple multi-provider TTS integration uniting Kokoro, Chatterbox & ElevenLabs into expressive long dialogue",
    skillIds: ["python", "fastapi", "react", "typescript", "websockets", "docker"],
    isPlaceholder: false,
  },
  {
    id: "wind-turbine-ml",
    title: "WindSense ML — Turbine Health & Repair Cost Forecaster",
    tagline:
      "Hackathon ML model predicting windmill health, repair cost estimates, and the max safe window before costs spike.",
    period: "Hackathon Build",
    status: "Completed",
    category: "ML & Data",
    problem:
      "Unmonitored mechanical wear across wind turbines leads to sudden breakdowns and steep repair bills once component degradation crosses critical thresholds.",
    solution:
      "Built an ML predictive-maintenance pipeline over multi-sensor wind turbine SCADA telemetry (10+ simulated & historical operational signals) to forecast turbine health scores, estimate repair costs, and compute the maximum safe lead time before costs escalate.",
    outcomes: [
      "Engineered features across 10+ simulated & SCADA turbine sensors (wind, rotor, temperature, power).",
      "Predicted overall turbine health, expected repair cost, and max maintenance window before cost escalation.",
      "Delivered a complete end-to-end hackathon prototype linking ML predictions to maintenance prioritization.",
    ],
    accentMetric: "Health + Cost + Safe Window",
    whatIBring:
      "Translating multi-sensor SCADA telemetry into actionable ML health, cost & maintenance-window forecasts",
    skillIds: ["python", "fastapi", "react", "typescript"],
    repoUrl: "https://github.com/hitarth-ganatra-college/WattWise",
    isPlaceholder: false,
  },
  {
    id: "personal-os",
    title: "PersonalOS — All-in-One Productivity Toolkit",
    tagline: "Offline-first Flutter workspace unifying tasks, habits, finance, notes, and a RAG AI assistant.",
    period: "Nov 2024 – Apr 2025",
    status: "Completed",
    category: "Mobile & AI",
    problem:
      "Daily personal workflows were split across 5+ disconnected apps for tasks, habits, notes, and expense tracking.",
    solution:
      "Architected an offline-first Flutter client backed by SQLite, Node.js, MongoDB sync, and a FastAPI + LangGraph RAG assistant that generates tasks and habits from natural language.",
    outcomes: [
      "Consolidated 5+ productivity workflows into a single unified mobile ecosystem.",
      "Implemented bidirectional offline-first SQLite ↔ MongoDB synchronization.",
      "Automated CI/CD release pipelines, cutting manual deployment effort by ~75%.",
    ],
    accentMetric: "~75% less deploy effort",
    whatIBring: "Offline-first Flutter architecture + ~75% faster CI/CD delivery",
    skillIds: ["flutter", "nodejs", "langchain", "langgraph", "rag", "mongodb", "sqlite", "fastapi", "docker"],
    repoUrl: "https://github.com/hitarth-ganatra-college/Toolkit",
    isPlaceholder: false,
  },
  {
    id: "lazy-query",
    title: "Lazy Query — Natural Language Data Query Engine",
    tagline: "Ask relational databases questions in plain English and inspect auto-generated visual analytics.",
    period: "Dec 2025 – Mar 2026",
    status: "Completed",
    category: "Agentic AI",
    problem:
      "Non-technical teammates struggled to write multi-table SQL joins and convert query results into quick charts.",
    solution:
      "Built a full-stack NL-to-SQL engine using LangChain/LangGraph intent classification, schema-aware query parsing, and a distributed FastAPI + PostgreSQL + React analytics UI.",
    outcomes: [
      "Achieved 75% query accuracy across multi-table relational database schemas.",
      "Engineered safe SQL generation with automatic Pandas/React visual chart outputs.",
      "Designed modular schema-injection prompts supporting PostgreSQL and SQLite targets.",
    ],
    accentMetric: "75% multi-table accuracy",
    whatIBring: "75% multi-table NL-to-SQL accuracy with automated chart analytics",
    skillIds: ["python", "fastapi", "langchain", "langgraph", "rag", "postgresql", "sqlite", "react", "typescript"],
    repoUrl: "https://github.com/hitarth-ganatra/LazyQuery",
    isPlaceholder: false,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "wexai",
    role: "Agentic AI Project Intern",
    company: "Wexai Multiwebx AI Innovations",
    location: "Ahmedabad",
    period: "May 2026 – June 2026",
    type: "Internship",
    highlights: [
      "Building multi-step Agentic AI workflows with conditional routing, chainful RAG, reflection loops, and tool-calling pipelines using LangGraph.",
      "Engineering low-latency bi-directional communication infrastructure using WebSockets and WebRTC across distributed service boundaries for voice-enabled AI systems.",
    ],
    skillIds: ["langgraph", "langchain", "rag", "python", "fastapi", "websockets"],
  },
  {
    id: "brainybeam",
    role: "Python Django Intern",
    company: "Brainybeam Info-Tech Pvt. Ltd.",
    location: "Ahmedabad",
    period: "May 2024 – June 2024",
    type: "Internship",
    highlights: [
      "Developed and deployed server-side web applications using Python and Django, contributing to live production modules in an agile environment.",
      "Implemented backend business logic, relational database models, and REST API endpoints across the full SDLC.",
    ],
    skillIds: ["python", "postgresql", "fastapi", "docker"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Nirma University",
    period: "2025 – 2027 (Ongoing)",
    score: "CGPA: 8.48",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "CHARUSAT University",
    period: "2022 – 2025",
    score: "CGPA: 9.54",
    note: "Full Merit Scholarship Recipient",
  },
];

export const BADGES: BadgeItem[] = [
  {
    id: "merit-scholarship",
    title: "Full Merit Scholarship & Academic Excellence",
    issuer: "CHARUSAT University",
    year: "2022 – 2025",
    kind: "Scholarship",
    description:
      "Awarded a 100% merit scholarship across the entire BCA degree for consistently maintaining a 9+ CGPA (graduated 9.54).",
  },
  {
    id: "placeholder-ai-cert",
    title: "Agentic AI & LangGraph Systems (Placeholder Badge)",
    issuer: "Add Issuer / Certificate Link",
    year: "2026",
    kind: "Certification",
    description:
      "Placeholder slot for your verified AI, Cloud, or DeepLearning.AI / AWS / Postman credential.",
    credentialUrl: "https://example.com/credential",
    isPlaceholder: true,
  },
  {
    id: "placeholder-hackathon",
    title: "Hackathon / Open Source Highlight (Placeholder)",
    issuer: "Add Event Name",
    year: "2025",
    kind: "Hackathon",
    description:
      "Placeholder slot for hackathon placements, Dev.to top posts, or notable GitHub open-source milestones.",
    credentialUrl: "https://example.com/hackathon",
    isPlaceholder: true,
  },
];
