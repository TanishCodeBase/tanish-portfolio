import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";

export default function ProjectModal({ project, onClose }) {
  const isOpen = !!project;

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg-deep/85 backdrop-blur-md"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-panel border border-line-hover bg-bg-card p-6 md:p-8 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} details`}
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-lg text-fg-muted hover:text-fg-primary hover:bg-white/[0.06] border border-transparent hover:border-line transition-all duration-150"
              aria-label="Close"
            >
              <X size={16} />
            </button>

            {/* Header */}
            <div className="mb-6 pr-10">
              <span className="font-mono text-[10px] tracking-[0.15em] text-accent uppercase font-semibold">
                {project.type}
              </span>
              <h3 className="font-display text-xl md:text-2xl font-bold text-fg-primary mt-1">
                {project.title}
              </h3>
              <p className="text-fg-secondary text-sm mt-2 leading-relaxed">
                {project.tagline}
              </p>
            </div>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.stack?.map((tech) => (
                <span key={tech} className="tag-accent">
                  {tech}
                </span>
              ))}
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-mono text-[10px] tracking-[0.12em] text-fg-muted/70 uppercase mb-2">
                  Problem
                </h4>
                <p className="text-fg-secondary text-sm leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-[10px] tracking-[0.12em] text-fg-muted/70 uppercase mb-2">
                  Overview
                </h4>
                <p className="text-fg-secondary text-sm leading-relaxed">
                  {project.overview}
                </p>
              </div>
            </div>

            {/* Features */}
            {project.features?.length > 0 && (
              <div className="mb-6">
                <h4 className="font-mono text-[10px] tracking-[0.12em] text-fg-muted/70 uppercase mb-3">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {project.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-fg-secondary"
                    >
                      <span className="text-accent font-mono text-xs mt-0.5 select-none">
                        ↳
                      </span>
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Status + outcome */}
            <div className="p-4 rounded-lg bg-white/[0.02] border border-line mb-6">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-[10px] text-fg-muted/70 tracking-wider uppercase">
                  Status
                </span>
                <span className="font-mono text-[11px] text-accent font-semibold">
                  {project.status}
                </span>
              </div>
              <p className="text-fg-secondary text-sm leading-relaxed">
                {project.outcome}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2 border-t border-line">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 mt-4 px-4 py-2 rounded-lg text-sm font-medium border border-line text-fg-primary hover:bg-white/[0.04] hover:border-line-hover transition-all duration-150"
                >
                  <GithubIcon size={14} />
                  View Source
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 mt-4 px-4 py-2 rounded-lg text-sm font-medium bg-accent text-white hover:bg-accent-hover shadow-glow transition-all duration-150"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}
              {!project.github && !project.demo && (
                <p className="mt-4 font-mono text-[11px] text-fg-muted/50 italic">
                  Links will be added when project is publicly available.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
