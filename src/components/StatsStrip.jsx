import { motion } from "framer-motion";
import { getStats } from "../data/portfolio";

export default function StatsStrip() {
  const stats = getStats();

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto px-5 md:px-8"
    >
      <div className="glass px-6 py-5 md:px-10 md:py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center text-center py-2 ${
                idx > 0 ? "md:border-l md:border-line" : ""
              }`}
            >
              <span className="font-mono text-3xl md:text-4xl font-bold text-fg-primary tracking-tight leading-none">
                {stat.value}
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-fg-secondary/70 uppercase mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
