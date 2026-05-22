// ─── Portfolio Data ───
// All content is defined here for easy editing.
// Every stat is computed dynamically from these arrays — nothing is hardcoded.

// ─── Configurable Links ───
// Replace these with real URLs before deployment.
export const CONFIG = {
  name: "Tanish",
  identity: "ECE Student • AI & Data Science",
  email: "diwakartanish4188@gmail.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  resumeUrl: "#",
};

// ─── Navigation ───
export const NAV_LINKS = [
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

// ─── Skills Architecture ───
export const SKILLS = [
  {
    category: "Programming",
    icon: "code",
    items: ["Python", "C++", "JavaScript"],
  },
  {
    category: "Web & Frontend",
    icon: "server",
    items: ["React", "HTML", "CSS"],
  },
  {
    category: "Tools & Platforms",
    icon: "wrench",
    items: ["GitHub", "VS Code", "Docker"],
  },
];

// ─── Projects ───
export const PROJECTS = [
  {
    id: "vaultsentinel",
    title: "VaultSentinel",
    tagline: "AI-powered anomaly detection and intelligent monitoring system built during a hackathon.",
    type: "FEATURED PROJECT",
    featured: true,
    stack: ["FastAPI", "React", "PyOD", "Ollama"],
    problem:
      "Explored anomaly detection and intelligent workflows by building a system that analyzes unusual activity patterns through AI-assisted monitoring.",
    overview:
      "Built using PyOD anomaly detection and local LLM experimentation to understand intelligent system workflows and data-driven analysis.",
    features: [
      "Unsupervised anomaly detection via PyOD",
      "Edge LLM integration via Ollama for log analysis",
      "Automated system isolation workflows",
      "Real-time event logging console",
    ],
    status: "In Active Development",
    outcome:
      "Detects anomalous log signatures and drafts isolation steps in sub-second latency.",
    github: null,
  },
];

// ─── Education ───
export const EDUCATION = [
  {
    year: "2024 — Present",
    institution: "SRM Institute of Science & Technology",
    degree: "B.Tech — Electronics & Communication Engineering",
    current: true,
    statusTag: "3RD YEAR",
    cgpa: "9.25",
    focusTags: ["AI", "Data Science", "Software Development"],
    description: "Building practical technical skills through academics, certifications, projects, and hands-on learning.",
  },
  {
    year: "2022 — 2023",
    institution: "Class 12 — CBSE",
    degree: "Science (PCM)",
    description: "Completed senior secondary education with Physics, Chemistry, and Mathematics.",
  },
  {
    year: "2020 — 2021",
    institution: "Class 10 — CBSE",
    description: "Completed secondary education with strong academic foundations.",
  },
];

// ─── Timeline ───
export const TIMELINE = [
  {
    phase: "FOUNDATION",
    title: "Programming Foundations",
    description:
      "Started with Python, C++, and problem-solving while learning programming fundamentals.",
  },
  {
    phase: "SKILL BUILDING",
    title: "Software & Web Development",
    description:
      "Explored DSA, backend fundamentals, APIs, and began building software projects.",
  },
  {
    phase: "TEAM EXECUTION",
    title: "Hackathons & Collaboration",
    description:
      "Collaborated in hackathons to rapidly prototype ideas under tight deadlines.",
  },
  {
    phase: "CLOUD & AI",
    title: "Cloud & AI Learning Paths",
    description:
      "Explored cloud platforms, AI concepts, and hands-on learning programs.",
  },
];

// ─── Certifications ───
export const CERTIFICATIONS = [
  {
    name: "Microsoft AI Learning Path",
    issuer: "Microsoft",
    year: "2025",
    description: "Completed structured learning in Azure AI concepts, cloud services, and AI fundamentals.",
  },
  {
    name: "Google Cloud Learning Badges",
    issuer: "Google Cloud",
    year: "2025",
    description: "Earned hands-on learning badges in cloud infrastructure, IAM, and AI fundamentals.",
  },
];

// ─── Contact Actions ───
export const CONTACT_ACTIONS = [
  { label: "Email", href: `mailto:${CONFIG.email}`, icon: "mail", copyable: CONFIG.email },
  { label: "GitHub", href: CONFIG.github, icon: "github", external: true },
  { label: "LinkedIn", href: CONFIG.linkedin, icon: "linkedin", external: true },
  { label: "Resume", href: CONFIG.resumeUrl, icon: "file-text", external: false },
];

// ─── Dynamic Stats (computed from real data) ───
export function getStats() {
  const projectCount = PROJECTS.filter((p) => !p.openSlot).length;
  const certCount = CERTIFICATIONS.length;
  const techCount = new Set(SKILLS.flatMap((s) => s.items)).size;

  return [
    { value: projectCount, label: "Projects Built" },
    { value: certCount, label: "Certifications" },
    { value: techCount, label: "Technologies" },
  ];
}
