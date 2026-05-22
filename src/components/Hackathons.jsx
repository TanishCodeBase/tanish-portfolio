import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { HACKATHONS } from "../data/portfolio";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: i * 0.08,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function Hackathons() {
  return (
    <section
      id="hackathons"
      className="w-full max-w-6xl mx-auto px-5 md:px-8 scroll-mt-24"
    >
      {/* Header */}
      <div className="space-y-3 mb-6">
        <span className="section-label">Building</span>
        <h2 className="section-heading">Hackathons & Build Experience</h2>
        <p className="text-fg-muted text-sm md:text-base max-w-lg leading-relaxed">
          Fast execution, experimentation, and collaborative problem-solving
          through technical competitions.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {HACKATHONS.map((hack, idx) => (
          <motion.div
            key={hack.event}
            custom={idx}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="glass px-5 py-4 shadow-glow-card group hover:border-line-hover transition-all duration-200"
          >
            {/* Year + result badge */}
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] text-fg-muted/50">
                {hack.year}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-accent bg-accent/[0.05] border border-accent/15 rounded-md px-2 py-[3px]">
                <Zap size={10} />
                {hack.result}
              </span>
            </div>

            {/* Event title */}
            <h3 className="font-display font-bold text-[15px] text-fg-primary tracking-tight">
              {hack.event}
            </h3>

            {/* Summary */}
            <p className="text-fg-muted text-[13px] leading-relaxed mt-1.5">
              {hack.summary}
            </p>

            {/* Focus tags */}
            <div className="font-mono text-[10px] text-fg-muted/50 tracking-wide mt-3 pt-3 border-t border-line">
              {hack.focus}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
