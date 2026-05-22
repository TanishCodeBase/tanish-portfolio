import { motion } from "framer-motion";
import { TIMELINE } from "../data/portfolio";

const nodeVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      delay: i * 0.1,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function Timeline() {
  return (
    <section
      id="journey"
      className="w-full max-w-6xl mx-auto px-5 md:px-8 scroll-mt-24"
    >
      {/* Header */}
      <div className="space-y-3 mb-4">
        <span className="section-label">Journey</span>
        <h2 className="section-heading">Technical Journey</h2>
        <p className="text-fg-muted text-sm md:text-base max-w-lg leading-relaxed">
          A focused path from programming foundations to AI, cybersecurity, and
          software systems.
        </p>
      </div>

      {/* Timeline track */}
      <div className="relative lg:max-w-3xl">
        {/* Vertical line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line opacity-70" />

        <div className="space-y-1">
          {TIMELINE.map((item, idx) => {
            const isLast = idx === TIMELINE.length - 1;

            return (
              <motion.div
                key={item.phase}
                custom={idx}
                variants={nodeVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="relative flex gap-5 group"
              >
                {/* Node */}
                <div className="relative z-10 flex-shrink-0 mt-1">
                  <div
                    className={`w-[15px] h-[15px] rounded-full border-2 transition-colors duration-200 ${
                      isLast
                        ? "border-accent bg-accent/15 shadow-[0_0_6px_rgba(94,106,210,0.2)]"
                        : "border-line-hover bg-bg-card group-hover:border-accent/40"
                    }`}
                  />
                </div>

                {/* Content card */}
                <div className="flex-1 pb-8">
                  <div className="glass px-4 py-3.5 group-hover:border-line-hover transition-all duration-200">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase font-semibold">
                      {item.phase}
                    </span>
                    <h3 className="font-display font-bold text-[15px] text-fg-primary tracking-tight mt-1">
                      {item.title}
                    </h3>
                    <p className="text-fg-muted text-[13px] leading-relaxed mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
