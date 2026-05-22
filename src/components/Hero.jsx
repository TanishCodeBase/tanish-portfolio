import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, ArrowRight } from "lucide-react";
import { CONFIG } from "../data/portfolio";
import { useSettings } from "../hooks/useSettings";
import { GithubIcon, LinkedinIcon } from "./icons";

// ─── Typewriter Hook ───
const ROTATING_TEXTS = [
  "Learning AI & data-driven systems",
  "Building hands-on technical projects",
  "Exploring software & intelligent systems",
  "Practicing problem-solving through development",
  "Continuously learning AI & Data Science",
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

// Premium Portrait Card component
function PortraitCard({ name, identity, availability, portraitUrl }) {
  const isGreenStatus = availability
    ? ["open", "intern", "available"].some((term) =>
        availability.toLowerCase().includes(term)
      )
    : true;

  return (
    <div className="relative w-full flex justify-center lg:justify-end">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/10 blur-[120px] opacity-40 -z-10 pointer-events-none" />

      {/* Floating Portrait Card */}
      <motion.div
        className="relative w-full aspect-[4/5] max-w-[320px] lg:max-w-[410px] rounded-3xl bg-gradient-to-br from-bg-card/80 to-bg-card/30 backdrop-blur-xl border border-white/[0.08] shadow-[0_20px_80px_rgba(94,106,210,0.12)] overflow-hidden flex flex-col justify-end"
        animate={{
          y: [0, -5, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {portraitUrl ? (
          <img
            src={portraitUrl}
            alt={name || "Tanish Diwakar"}
            className="absolute inset-0 w-full h-full object-cover object-center rounded-[28px] brightness-[1.05] contrast-[0.98] select-none"
          />
        ) : (
          /* Fallback TD State */
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-bg-card/60 to-bg-card/10 border border-white/[0.04] rounded-[28px]">
            <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-accent/5 border border-accent/20 shadow-glow mb-4">
              <span className="font-display font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-white via-fg-primary to-accent/90 select-none">
                TD
              </span>
              <div className="absolute inset-0 rounded-full bg-accent/5 blur-md" />
            </div>
            <span className="text-[10px] font-mono text-fg-muted/60 uppercase tracking-widest">
              Portrait Placeholder
            </span>
            <span className="text-[9px] font-mono text-fg-muted/30 mt-1">
              Configure in Admin Portal
            </span>
          </div>
        )}

        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none rounded-[28px]" />

        {/* Bottom Overlay Content */}
        <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 flex items-end justify-between gap-4 z-10 pointer-events-none select-none">
          {/* Bottom Left: Identity Text */}
          <div className="flex flex-col gap-1">
            <h4 className="font-display font-bold text-base md:text-lg text-white opacity-90 leading-tight">
              {name || "Tanish Diwakar"}
            </h4>
            <div className="flex items-center gap-2">
              <span className="h-px w-3 bg-accent shrink-0" />
              <span className="font-mono text-[10px] md:text-xs text-fg-secondary/80 uppercase tracking-wider font-semibold truncate max-w-[140px] md:max-w-[180px]">
                {identity || "ECE Student • AI & Data Science"}
              </span>
            </div>
          </div>

          {/* Bottom Right: Status Pill */}
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] md:text-[10px] font-mono font-bold shrink-0 border ${
            isGreenStatus
              ? "bg-emerald-950/70 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.12)]"
              : "bg-bg-card/85 border-line text-fg-secondary shadow-glow"
          }`}>
            <span className="relative flex h-1.5 w-1.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isGreenStatus ? "bg-emerald-400" : "bg-accent/70"
              }`}></span>
              <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                isGreenStatus ? "bg-emerald-500" : "bg-accent"
              }`}></span>
            </span>
            <span>{(availability || "Open to Internships").toUpperCase()}</span>
          </div>
        </div>
      </motion.div>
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

  const github = settings.github || CONFIG.github;
  const linkedin = settings.linkedin || CONFIG.linkedin;
  const resumeUrl = settings.resumeUrl || CONFIG.resumeUrl;
  const availability = settings.availability?.trim() || "Actively Learning AI & Data Science";
  const portraitUrl = settings.portraitUrl || "";

  const isOpen = availability.toLowerCase().includes("open") || availability.toLowerCase().includes("intern");

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto px-5 md:px-8 pt-12 md:pt-14 pb-8 md:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
          {/* Left — Identity */}
          <motion.div
            className="w-full space-y-8 md:space-y-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Top Status Pill */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono bg-bg-card/65 backdrop-blur-xl border border-line hover:border-accent/30 hover:shadow-glow transition-all duration-300 group">
                <span className="relative flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOpen ? "bg-emerald-400" : "bg-accent/70"}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isOpen ? "bg-emerald-500" : "bg-accent"}`}></span>
                </span>
                <span className="text-fg-secondary font-medium group-hover:text-fg-primary transition-colors">
                  {availability}
                </span>
              </div>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight text-white leading-[1.1] md:leading-[1.05]"
            >
              Hello, I’m <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-fg-primary to-accent/90 drop-shadow-[0_2px_10px_rgba(94,106,210,0.18)]">
                {name}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="font-display text-lg md:text-xl font-medium text-accent/80 tracking-wide -mt-4 md:-mt-6"
            >
              {identity}
            </motion.p>

            {/* Description Text */}
            <motion.div
              variants={itemVariants}
              className="text-fg-secondary text-base md:text-[1.05rem] leading-relaxed max-w-[650px] font-sans"
            >
              {description ? (
                <p>{description}</p>
              ) : (
                <p>
                  3rd-year ECE student at SRM Institute of Science and Technology,
                  exploring Artificial Intelligence, Data Science, and software development
                  through hands-on projects, certifications, and continuous learning.
                </p>
              )}
            </motion.div>

            {/* Terminal typewriter */}
            <motion.div
              variants={itemVariants}
              className="font-mono text-xs md:text-sm py-3 px-4 bg-bg-card/45 backdrop-blur-md border border-line rounded-xl text-accent w-full max-w-[480px] flex items-center gap-2.5 shadow-glow"
            >
              <span className="text-emerald-400/90 font-semibold select-none">sys@tanish:~#</span>
              <span className="truncate text-fg-secondary font-medium">
                <TypewriterText phrases={rotatingTexts} />
              </span>
              <span className="w-1.5 h-4 bg-accent animate-pulse flex-shrink-0" />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2"
            >
              {/* Primary Button */}
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 rounded-xl font-semibold text-sm bg-accent text-white hover:bg-accent-hover shadow-glow hover:shadow-glow-lg hover:-translate-y-[2px] transition-all duration-200 h-12"
              >
                <span>Explore Projects</span>
                <ArrowRight size={15} />
              </a>

              {/* Secondary Buttons */}
              {resumeUrl && resumeUrl !== "#" && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 rounded-xl font-semibold text-sm glass border border-line text-fg-primary hover:bg-white/[0.04] hover:-translate-y-[2px] transition-all duration-200 h-12"
                >
                  <FileText size={15} className="text-fg-muted" />
                  <span>Resume</span>
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 rounded-xl font-semibold text-sm glass border border-line text-fg-primary hover:bg-white/[0.04] hover:-translate-y-[2px] transition-all duration-200 h-12"
                >
                  <GithubIcon size={15} className="text-fg-muted" />
                  <span>GitHub</span>
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 rounded-xl font-semibold text-sm glass border border-line text-fg-primary hover:bg-white/[0.04] hover:-translate-y-[2px] transition-all duration-200 h-12"
                >
                  <LinkedinIcon size={15} className="text-fg-muted" />
                  <span>LinkedIn</span>
                </a>
              )}
            </motion.div>
          </motion.div>

          {/* Right — Visual (Portrait Card) */}
          <motion.div
            className="flex justify-center lg:justify-end order-first lg:order-none mb-8 lg:mb-0 w-full relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <PortraitCard
              name={name}
              identity={identity}
              availability={availability}
              portraitUrl={portraitUrl}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
