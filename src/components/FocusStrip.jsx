// ─── Current Focus Strip ───
// Replaces StatsStrip. Shows focus areas as premium pills below hero.

import { motion } from "framer-motion";
import { useSettings } from "../hooks/useSettings";

const DEFAULT_ITEMS = [
  "Artificial Intelligence",
  "Data Science",
  "Software Development",
  "Continuous Learning",
  "Hands-on Projects",
];

export default function FocusStrip() {
  const { settings } = useSettings();
  const items = settings.focusItems?.length > 0 ? settings.focusItems : DEFAULT_ITEMS;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto px-5 md:px-8"
    >
      <div className="glass px-5 py-4 md:px-8 md:py-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[10px] tracking-[0.12em] text-fg-muted/50 uppercase">
            Current Focus
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              key={item}
              className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white/[0.02] border border-line text-[12px] text-fg-secondary font-medium hover:border-accent/20 hover:text-fg-primary transition-all duration-200"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
