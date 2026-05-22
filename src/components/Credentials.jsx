// ─── LinkedIn-Style Credentials ───
// Dynamic Firestore data with image cards + fallback to hardcoded defaults.

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useCollection } from "../hooks/useCollection";
import { CERTIFICATIONS } from "../data/portfolio";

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

export default function Credentials() {
  const { data, loading } = useCollection("certifications");

  // Use Firestore data if available, fallback to hardcoded
  const certs = data.length > 0
    ? data.filter((c) => c.visible !== false)
    : CERTIFICATIONS.map((c, i) => ({ id: `default-${i}`, ...c, order: i }));

  return (
    <section
      id="credentials"
      className="w-full max-w-6xl mx-auto px-5 md:px-8 scroll-mt-24"
    >
      {/* Header */}
      <div className="space-y-3 mb-6">
        <span className="section-label">Credentials</span>
        <h2 className="section-heading">Learning & Certifications</h2>
        <p className="text-fg-muted text-sm md:text-base max-w-lg leading-relaxed">
          Learning through certifications, cloud programs, and hands-on
          technical exploration.
        </p>
      </div>

      {/* Cards grid — 2 col desktop, 1 col mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certs.map((cert, idx) => (
          <motion.div
            key={cert.id || cert.name}
            custom={idx}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="glass shadow-glow-card group hover:border-line-hover hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
          >
            {/* Certificate image — aspect-video, compact */}
            {cert.imageUrl && (
              <div className="w-full aspect-video bg-white/[0.02] border-b border-line overflow-hidden">
                <img
                  src={cert.imageUrl}
                  alt={cert.name}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            )}

            {/* Content */}
            <div className="px-5 py-4 space-y-2.5">
              {/* Title — most prominent */}
              <h3 className="font-display font-bold text-[15px] text-fg-primary tracking-tight leading-snug">
                {cert.name}
              </h3>

              {/* Issuer + date */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.12em] text-accent uppercase font-semibold">
                  {cert.issuer}
                </span>
                <span className="font-mono text-[10px] text-fg-muted/50">
                  {cert.issueDate || cert.year}
                </span>
              </div>

              {/* Skills tags */}
              {cert.skills?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cert.skills.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {/* Credential ID — only if exists */}
              {cert.credentialId && (
                <p className="font-mono text-[10px] text-fg-muted/40 tracking-wide">
                  Credential: {cert.credentialId}
                </p>
              )}

              {/* View Credential CTA */}
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] text-accent font-medium hover:text-accent-hover transition-colors pt-1"
                >
                  View Credential
                  <ExternalLink size={11} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
