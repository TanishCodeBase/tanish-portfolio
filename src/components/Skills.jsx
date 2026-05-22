import { motion } from "framer-motion";
import { Code, Server, Wrench, Brain, Laptop, Database } from "lucide-react";
import { useCollection } from "../hooks/useCollection";
import { SKILLS } from "../data/portfolio";

const ICON_MAP = {
  code: Code,
  server: Server,
  wrench: Wrench,
  brain: Brain,
  laptop: Laptop,
  database: Database,
};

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

export default function Skills() {
  const { data, loading } = useCollection("skills");

  // Use Firestore if available, fallback to hardcoded
  const skills = data.length > 0
    ? data.filter((s) => s.visible !== false)
    : SKILLS;

  return (
    <section
      id="skills"
      className="w-full max-w-6xl mx-auto px-5 md:px-8 scroll-mt-24"
    >
      {/* Header */}
      <div className="space-y-3 mb-7">
        <span className="section-label">Skills</span>
        <h2 className="section-heading">
          Technical Stack & Capabilities
        </h2>
        <p className="text-fg-muted text-sm md:text-base max-w-lg leading-relaxed">
          Technologies and tools I use to build software and learn through
          hands-on projects.
        </p>
      </div>

      {/* Dynamic grid */}
      <div className={`grid grid-cols-1 gap-5 ${
        skills.length <= 3 ? "md:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-3"
      }`}>
        {skills.map((group, idx) => {
          const IconComponent = ICON_MAP[group.icon] || Code;

          return (
            <motion.div
              key={group.id || group.category}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="glass p-4 shadow-glow-card group hover:-translate-y-1 hover:scale-[1.005] hover:border-line-hover transition-all duration-200"
            >
              {/* Category header */}
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 rounded-lg bg-white/[0.02] border border-line group-hover:border-accent/20 group-hover:bg-accent/[0.04] transition-all duration-200">
                  <IconComponent
                    size={17}
                    className="text-accent"
                  />
                </div>
                <h3 className="font-display font-bold text-[15px] text-fg-primary tracking-tight">
                  {group.category}
                </h3>
              </div>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2">
                {(group.items || []).map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
