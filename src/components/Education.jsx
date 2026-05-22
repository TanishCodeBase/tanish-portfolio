import { motion } from "framer-motion";
import { useCollection } from "../hooks/useCollection";
import { EDUCATION as DEFAULT_EDUCATION } from "../data/portfolio";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.1,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function Education() {
  const { data: dbEducation } = useCollection("education");

  const educationItems = dbEducation.length > 0
    ? dbEducation.filter((item) => item.visible !== false)
    : DEFAULT_EDUCATION;

  return (
    <section
      id="education"
      className="w-full max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16 scroll-mt-24"
    >
      {/* Header */}
      <div className="space-y-3 mb-12 md:mb-16">
        <span className="section-label">Education</span>
        <h2 className="section-heading">Education Journey</h2>
        <p className="text-fg-muted text-sm md:text-base max-w-lg leading-relaxed">
          Academic background and learning foundation supporting my journey into AI, Data Science, and software development.
        </p>
      </div>

      {/* Timeline track container */}
      <div className="relative mt-8 md:mt-12">
        {/* Vertical line (Desktop: 48% offset, Mobile/Tablet: left) */}
        <div className="absolute left-[15px] lg:left-[48%] top-2 bottom-2 w-px -translate-x-1/2 bg-line/80 shadow-[0_0_8px_rgba(94,106,210,0.15)] opacity-60 pointer-events-none" />

        <div className="space-y-12 lg:space-y-16">
          {educationItems.map((item, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={idx}
                custom={idx}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className={`relative flex flex-col lg:flex-row items-start ${
                  isEven ? "lg:flex-row-reverse" : ""
                } group`}
              >
                {/* Timeline node circle */}
                <div className="absolute left-[15px] lg:left-[48%] top-6 -translate-x-1/2 z-10 flex items-center justify-center">
                  <div className="relative flex items-center justify-center w-3.5 h-3.5">
                    {item.current ? (
                      <>
                        {/* Subtler premium pulse outer ring */}
                        <motion.span
                          className="absolute rounded-full bg-accent/20 blur-[3px] pointer-events-none"
                          style={{ width: "24px", height: "24px" }}
                          animate={{
                            opacity: [0.25, 0.55, 0.25],
                            scale: [1, 1.25, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                        <span className="relative inline-flex rounded-full h-3 w-3 border-2 border-accent bg-bg-deep shadow-[0_0_10px_rgba(94,106,210,0.4)]" />
                      </>
                    ) : (
                      <span className="relative inline-flex rounded-full h-3 w-3 border-2 border-line-hover bg-bg-card group-hover:border-accent/40 transition-colors duration-200" />
                    )}
                  </div>
                </div>

                {/* Left/Right space taker for desktop */}
                <div className={`hidden lg:block ${isEven ? "lg:w-[52%]" : "lg:w-[48%]"}`} />

                {/* Card wrapper */}
                <div className={`w-full lg:w-[48%] pl-9 lg:pl-0 ${
                  isEven ? "lg:pr-8 flex lg:justify-end" : "lg:pl-8 flex lg:justify-start"
                }`}>
                  {/* Glass Card */}
                  <div className="w-full max-w-[500px] glass p-5 md:p-6 shadow-glow-card group-hover:border-accent/30 group-hover:shadow-glow-lg transition-all duration-300 rounded-[22px] flex flex-col gap-3">
                    {/* Header Row: Year + Badges */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] md:text-xs px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-line text-fg-secondary font-medium tracking-wide">
                        {item.year}
                      </span>
                      {item.current && (
                        <span className="tag-accent text-[9px] md:text-[10px] font-bold py-0.5 uppercase tracking-wider">
                          CURRENT
                        </span>
                      )}
                      {item.statusTag && (
                        <span className="font-mono text-[9px] md:text-[10px] px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.08] text-fg-muted uppercase font-bold tracking-wider hover:text-fg-secondary transition-colors duration-200">
                          {item.statusTag}
                        </span>
                      )}
                      {item.cgpa && (
                        <span className="font-mono text-[9px] md:text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 backdrop-blur-md font-bold uppercase tracking-wider">
                          CGPA {item.cgpa}
                        </span>
                      )}
                    </div>

                    {/* Institution & Degree */}
                    <div>
                      <h3 className="font-display font-bold text-[16px] md:text-lg text-fg-primary tracking-tight leading-snug">
                        {item.institution}
                      </h3>
                      {item.degree && (
                        <p className="text-accent font-medium text-xs md:text-sm mt-0.5">
                          {item.degree}
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    {item.description && (
                      <p className="text-fg-secondary text-xs md:text-[13px] leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    {/* Focus Tags */}
                    {item.focusTags && item.focusTags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.focusTags.map((tag) => (
                          <span key={tag} className="tag text-[9px] md:text-[10px] px-2 py-0.5 rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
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
