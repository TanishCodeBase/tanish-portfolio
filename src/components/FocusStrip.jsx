// ─── Dynamic Stats Strip ───
// Real-time portfolio stats from Firestore with animated counters.

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FolderOpen, Award, Cpu, BookOpen } from "lucide-react";
import { useCollection } from "../hooks/useCollection";

// ─── Animated Counter Hook ───
function useAnimatedCounter(target, duration = 1200) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current || target === 0) return;
    hasAnimated.current = true;

    const start = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  // Update if target changes after animation
  useEffect(() => {
    if (hasAnimated.current) setCount(target);
  }, [target]);

  return { count, ref };
}

function StatCard({ icon: Icon, value, label, index }) {
  const { count, ref } = useAnimatedCounter(value);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col items-center justify-center text-center py-4 px-3 group"
    >
      <div className="p-2 rounded-lg bg-white/[0.02] border border-line group-hover:border-accent/20 group-hover:bg-accent/[0.04] transition-all duration-300 mb-3">
        <Icon size={18} className="text-accent" />
      </div>
      <span className="font-mono text-3xl md:text-4xl font-bold text-fg-primary tracking-tight leading-none">
        {count}
      </span>
      <span className="font-mono text-[10px] tracking-[0.12em] text-fg-secondary/70 uppercase mt-2">
        {label}
      </span>
    </motion.div>
  );
}

export default function FocusStrip() {
  const { data: projects } = useCollection("projects");
  const { data: certs } = useCollection("certifications");
  const { data: skills } = useCollection("skills");

  const projectCount = projects.filter((p) => p.visible !== false).length;
  const certCount = certs.length;
  const techCount = skills.reduce((sum, s) => sum + (s.items?.length || 0), 0);
  const learningCount = certs.length; // Learning programs = certifications

  const stats = [
    { icon: FolderOpen, value: projectCount, label: "Projects" },
    { icon: Award, value: certCount, label: "Certifications" },
    { icon: Cpu, value: techCount, label: "Technologies" },
    { icon: BookOpen, value: learningCount, label: "Learning Programs" },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto px-5 md:px-8"
    >
      <div className="glass px-4 py-3 md:px-8 md:py-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`${
                idx > 0 ? "md:border-l md:border-line" : ""
              } ${idx >= 2 ? "border-t md:border-t-0 border-line" : ""}`}
            >
              <StatCard
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
                index={idx}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
