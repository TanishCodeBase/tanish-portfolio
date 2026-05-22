import { motion } from "framer-motion";
import { useSettings } from "../hooks/useSettings";

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const FOCUS_ITEMS = [
  "Artificial Intelligence",
  "Data Science",
  "Software Development",
  "Hackathons & Rapid Builds",
  "Continuous Learning",
];

export default function About() {
  const { settings } = useSettings();
  const focusItems = settings.focusItems?.length > 0 ? settings.focusItems : FOCUS_ITEMS;
  const identity = settings.identity || "ECE Student • AI & Data Science";
  const currentFocus = settings.currentFocus || "AI + DATA + SOFTWARE";
  return (
    <motion.section
      id="about"
      className="w-full max-w-6xl mx-auto px-5 md:px-8 scroll-mt-24"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left — 7 cols (~60%) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Label */}
          <span className="section-label">About</span>

          {/* Heading */}
          <h2 className="section-heading">
            Building software,{" "}
            <br className="hidden sm:block" />
            AI systems, and{" "}
            <br className="hidden sm:block" />
            data-driven solutions.
          </h2>

          {/* Body */}
          <p className="text-fg-secondary text-base md:text-[17px] leading-relaxed max-w-[480px]">
            I enjoy learning through hands-on projects, experimenting with
            AI and data-driven workflows, and solving technical problems
            through software. My current interests focus on Artificial
            Intelligence, Data Science, and software development.
          </p>

          <div className="font-mono text-[11px] text-fg-muted/50 tracking-wide">
            CURRENT_FOCUS / {currentFocus}
          </div>
        </div>

        {/* Right — 5 cols (~40%) — compact focus card */}
        <div className="lg:col-span-5 lg:pt-16">
          <div className="glass px-5 py-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[10px] tracking-[0.14em] text-fg-muted/70 uppercase">
                Current Focus
              </span>
            </div>

            <ul className="space-y-2">
              {focusItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[13px] text-fg-primary/75 font-medium"
                >
                  <span className="w-1 h-1 rounded-full bg-line-hover flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t border-line">
              <span className="font-mono text-[10px] text-fg-muted/45 tracking-wide">
                {identity}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
