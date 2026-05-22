import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { CONFIG } from "../data/portfolio";
import { useSettings } from "../hooks/useSettings";

// ─── Typewriter Hook ───
const ROTATING_TEXTS = [
  "Learning AI & Data Science",
  "Building hands-on projects",
  "Exploring intelligent systems",
  "Practicing data-driven problem solving",
  "Growing through software development",
  "Working toward AI & Data Science",
];

function useTypewriter(phrases, { typeSpeed = 50, deleteSpeed = 30, pauseTime = 2500, startDelay = 400 } = {}) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [phase, setPhase] = useState("typing"); // typing | pausing | deleting | waiting

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let delay;

    switch (phase) {
      case "typing":
        if (text.length < currentPhrase.length) {
          delay = typeSpeed + Math.random() * 20;
        } else {
          // Finished typing — enter reading pause
          delay = pauseTime;
          const t = setTimeout(() => setPhase("deleting"), delay);
          return () => clearTimeout(t);
        }
        break;
      case "deleting":
        if (text.length > 0) {
          delay = deleteSpeed;
        } else {
          // Finished deleting — wait before next phrase
          delay = startDelay;
          const t = setTimeout(() => {
            setPhraseIndex((prev) => (prev + 1) % phrases.length);
            setPhase("typing");
          }, delay);
          return () => clearTimeout(t);
        }
        break;
      default:
        return;
    }

    const timer = setTimeout(() => {
      if (phase === "typing") {
        setText(currentPhrase.slice(0, text.length + 1));
      } else if (phase === "deleting") {
        setText(currentPhrase.slice(0, text.length - 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, phraseIndex, phase, phrases, typeSpeed, deleteSpeed, pauseTime, startDelay]);

  return text;
}

// Minimal abstract technical composition — layered concentric geometry
// with signal flow paths. Pure SVG, no canvas, no particles.
function TechVisual() {
  return (
    <div className="relative w-full max-w-[320px] aspect-square">
      {/* Ambient glow layer — enhanced depth */}
      <div className="absolute inset-0 glow-radial opacity-80 rounded-2xl" />
      <div className="absolute inset-[15%] glow-radial opacity-50 rounded-full blur-xl" />

      {/* Glass container */}
      <div className="relative w-full h-full glass-strong p-5 flex flex-col justify-between overflow-hidden shadow-glow-lg">
        {/* SVG wireframe */}
        <div className="flex-1 flex items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            fill="none"
            className="w-full h-full max-w-[200px]"
            aria-hidden="true"
          >
            {/* Outer dashed boundary */}
            <rect
              x="8" y="8" width="184" height="184" rx="8"
              className="stroke-accent/25"
              strokeWidth="0.6"
              strokeDasharray="5 5"
            />
            {/* Mid ring */}
            <rect
              x="30" y="30" width="140" height="140" rx="6"
              className="stroke-fg-muted/15"
              strokeWidth="0.5"
            />
            {/* Inner focus ring */}
            <rect
              x="55" y="55" width="90" height="90" rx="4"
              className="stroke-accent/50"
              strokeWidth="1"
            />

            {/* Diagonals — structural precision */}
            <line x1="8" y1="8" x2="192" y2="192" className="stroke-accent/10" strokeWidth="0.4" strokeDasharray="4 4" />
            <line x1="192" y1="8" x2="8" y2="192" className="stroke-accent/10" strokeWidth="0.4" strokeDasharray="4 4" />

            {/* Center node — pulsing accent with bloom */}
            <circle cx="100" cy="100" r="20" className="fill-accent/[0.04]" />
            <circle cx="100" cy="100" r="12" className="fill-bg-card stroke-accent" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="3.5" className="fill-accent animate-pulse-slow" />

            {/* Corner nodes */}
            <circle cx="55" cy="55" r="2.5" className="fill-fg-muted/40" />
            <circle cx="145" cy="55" r="2.5" className="fill-fg-muted/40" />
            <circle cx="55" cy="145" r="2.5" className="fill-fg-muted/40" />
            <circle cx="145" cy="145" r="2.5" className="fill-fg-muted/40" />

            {/* Signal flow paths */}
            <path d="M55 55 L100 55 L100 88" className="stroke-accent/35" strokeWidth="0.8" />
            <path d="M145 145 L100 145 L100 112" className="stroke-accent/35" strokeWidth="0.8" />
            <path d="M145 55 L145 100 L112 100" className="stroke-fg-muted/20" strokeWidth="0.5" />
            <path d="M55 145 L55 100 L88 100" className="stroke-fg-muted/20" strokeWidth="0.5" />

            {/* Midpoint markers */}
            <circle cx="100" cy="55" r="1.5" className="fill-accent/50" />
            <circle cx="100" cy="145" r="1.5" className="fill-accent/50" />
          </svg>
        </div>

        {/* Bottom metadata labels */}
        <div className="relative z-10 flex justify-between items-center font-mono text-[9px] text-fg-muted/60 pt-2">
          <span>SYS / DEV_1.0</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-accent animate-pulse-slow" />
            ACTIVE
          </span>
        </div>
      </div>
    </div>
  );
}

// Stagger children animation config
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function TypewriterText({ phrases }) {
  const text = useTypewriter(phrases.length > 0 ? phrases : ROTATING_TEXTS);
  return <>{text}</>;
}

export default function Hero() {
  const { settings } = useSettings();
  const name = settings.name || CONFIG.name;
  const identity = settings.identity || CONFIG.identity;
  const description = settings.heroDescription || "";
  const rotatingTexts = settings.rotatingTexts?.length > 0 ? settings.rotatingTexts : ROTATING_TEXTS;

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex items-center"
    >
      <div className="w-full max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left — Identity (7 cols / ~60%) */}
          <motion.div
            className="lg:col-span-7 space-y-7"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* System label */}
            <motion.div variants={itemVariants}>
              <span className="section-label text-[10px]">
                {name.toUpperCase()}_DEV
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-hero-sm md:text-hero text-gradient"
            >
              Hi, I'm {name}
            </motion.h1>

            {/* Locked subtitle */}
            <motion.p
              variants={itemVariants}
              className="font-display text-xl md:text-2xl font-semibold text-fg-secondary -mt-2"
            >
              {identity}
            </motion.p>

            {/* Supporting text — sharper for recruiter scanning */}
            <motion.div
              variants={itemVariants}
              className="text-fg-muted text-base md:text-lg leading-relaxed max-w-[520px]"
            >
              {description ? (
                <p>{description}</p>
              ) : (
                <p>
                  I'm Tanish Diwakar, a 3rd-year student at SRM Institute of
                  Science and Technology with a growing focus on Artificial
                  Intelligence and Data Science. I enjoy learning through
                  hands-on projects, hackathons, and software development
                  while building toward a career in intelligent systems and
                  data-driven technologies.
                </p>
              )}
            </motion.div>

            {/* Terminal typewriter */}
            <motion.div
              variants={itemVariants}
              className="font-mono text-xs py-2.5 px-3.5 bg-white/[0.02] border border-line rounded-lg text-accent min-w-[300px] max-w-sm flex items-center gap-2"
            >
              <span className="text-fg-muted/40 select-none">&gt;</span>
              <span className="truncate"><TypewriterText phrases={rotatingTexts} /></span>
              <span className="w-[2px] h-3.5 bg-accent animate-pulse flex-shrink-0" />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-lg font-semibold text-sm bg-accent text-white hover:bg-accent-hover shadow-glow hover:shadow-glow-lg hover:-translate-y-[3px] transition-all duration-200"
              >
                View Projects
              </a>
              <a
                href={CONFIG.resumeUrl}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg font-semibold text-sm border border-line text-fg-primary hover:bg-white/[0.04] hover:border-line-hover hover:-translate-y-[3px] transition-all duration-200"
              >
                <FileText size={14} />
                View Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Visual (5 cols / ~40%) */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end pt-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <TechVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
