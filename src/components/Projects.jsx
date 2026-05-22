import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";
import { PROJECTS } from "../data/portfolio";
import { useCollection } from "../hooks/useCollection";
import ProjectModal from "./ProjectModal";

function FeaturedCard({ project, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      onClick={() => onOpen(project)}
      className="md:col-span-2 glass group cursor-pointer relative overflow-hidden hover:-translate-y-1 transition-all duration-200"
    >
      {/* Ambient glow — top-right corner */}
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-accent/[0.06] blur-3xl pointer-events-none" />

      <div className="relative p-5 md:p-7 space-y-4">
        {/* Header row */}
        <div className="flex items-start justify-between">
          <span className="tag-accent text-[10px]">{project.type}</span>
          <span className="p-1.5 rounded-md text-fg-muted group-hover:text-fg-primary group-hover:bg-white/[0.04] transition-all duration-200">
            <ArrowUpRight size={16} />
          </span>
        </div>

        {/* Title + tagline */}
        <div>
          <h3 className="font-display text-2xl md:text-[28px] font-bold text-fg-primary tracking-tighter">
            {project.title}
          </h3>
          <p className="text-fg-secondary text-sm md:text-base mt-1.5 leading-relaxed max-w-lg">
            {project.tagline}
          </p>
        </div>

        {/* Three-column info strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-3.5 border-y border-line text-[13px]">
          <div>
            <span className="font-mono text-[10px] text-fg-muted/70 tracking-wider block mb-1">
              PROBLEM
            </span>
            <span className="text-fg-secondary leading-relaxed">
              {project.problem}
            </span>
          </div>
          <div>
            <span className="font-mono text-[10px] text-fg-muted/70 tracking-wider block mb-1">
              APPROACH
            </span>
            <span className="text-fg-secondary leading-relaxed">
              PyOD anomaly detection + local Ollama LLM for log analysis and
              automated isolation.
            </span>
          </div>
          <div>
            <span className="font-mono text-[10px] text-fg-muted/70 tracking-wider block mb-1.5">
              STATUS
            </span>
            <span className="inline-flex items-center gap-2 text-accent font-semibold text-[13px] bg-accent/[0.06] border border-accent/15 rounded-md px-2.5 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-slow flex-shrink-0" />
              {project.status}
            </span>
          </div>
        </div>

        {/* Tech stack + actions */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-[12px] font-medium text-fg-muted hover:text-fg-primary transition-colors"
            >
              <GithubIcon size={13} />
              Source
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onClick={() => onOpen(project)}
      className={`glass group cursor-pointer px-5 py-4 flex flex-col justify-between hover:-translate-y-1 transition-all duration-200 ${
        project.openSlot ? "border-dashed" : ""
      }`}
      style={project.openSlot ? { borderStyle: "dashed" } : undefined}
    >
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.12em] text-accent uppercase font-semibold">
            {project.type}
          </span>
          {!project.openSlot && (
            <span className="p-1 rounded-md text-fg-muted/50 group-hover:text-fg-primary group-hover:bg-white/[0.04] transition-all duration-200">
              <ArrowUpRight size={13} />
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-lg text-fg-primary tracking-tight">
          {project.title}
        </h3>

        {/* Tagline */}
        <p className="text-fg-muted text-[13px] leading-relaxed line-clamp-3">
          {project.tagline}
        </p>
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5 pt-4 mt-auto">
        {project.stack.map((tech) => (
          <span key={tech} className="tag text-[10px]">
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const { data } = useCollection("projects");

  // Use Firestore if available, fallback to hardcoded
  const projects = data.length > 0
    ? data.filter((p) => p.visible !== false)
    : PROJECTS;

  const featured = projects.find((p) => p.featured);
  const supporting = projects.filter((p) => !p.featured);

  return (
    <>
      <section
        id="projects"
        className="w-full max-w-6xl mx-auto px-5 md:px-8 scroll-mt-24"
      >
        {/* Header */}
        <div className="space-y-3 mb-5">
          <span className="section-label">Projects</span>
          <h2 className="section-heading">
            Selected Work & Technical Builds
          </h2>
          <p className="text-fg-muted text-sm md:text-base max-w-lg leading-relaxed">
            A growing portfolio of technical systems, experiments, and software
            projects.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Featured — spans full width */}
          {featured && (
            <FeaturedCard project={featured} onOpen={setSelected} />
          )}

          {/* Supporting cards */}
          {supporting.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpen={setSelected}
            />
          ))}
        </div>
      </section>

      {/* Modal */}
      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
