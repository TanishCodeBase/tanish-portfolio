import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, FileText, ExternalLink, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { CONTACT_ACTIONS, CONFIG } from "../data/portfolio";
import { useSettings } from "../hooks/useSettings";

const ICON_MAP = {
  mail: Mail,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  "file-text": FileText,
};

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { settings } = useSettings();
  const email = settings.email || CONFIG.email;
  const github = settings.github || CONFIG.github;
  const linkedin = settings.linkedin || CONFIG.linkedin;
  const resumeUrl = settings.resumeUrl || CONFIG.resumeUrl;

  const actions = [
    { label: "Email", href: `mailto:${email}`, icon: "mail" },
    { label: "GitHub", href: github, icon: "github", external: true },
    { label: "LinkedIn", href: linkedin, icon: "linkedin", external: true },
    { label: "Resume", href: resumeUrl, icon: "file-text" },
  ];

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback — do nothing
    }
  };

  return (
    <motion.section
      id="contact"
      className="w-full max-w-6xl mx-auto px-5 md:px-8 scroll-mt-24"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <div className="max-w-2xl mx-auto text-center space-y-4">
        {/* Header */}
        <span className="section-label">Contact</span>
        <h2 className="section-heading">
          Let's Build Something Meaningful
        </h2>
        <p className="text-fg-muted text-sm md:text-base leading-relaxed max-w-md mx-auto">
          Open to internships, collaborations, hackathons, and technical
          discussions.
        </p>
      </div>

      {/* Quick actions panel */}
      <div className="max-w-lg mx-auto mt-8">
        <div className="glass px-5 py-4 shadow-glow-card">
          <div className="grid grid-cols-2 gap-3">
            {actions.map((action) => {
              const IconComponent = ICON_MAP[action.icon] || ExternalLink;

              return (
                <a
                  key={action.label}
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg border border-line text-fg-secondary hover:text-fg-primary hover:bg-white/[0.03] hover:border-line-hover hover:-translate-y-[2px] transition-all duration-200"
                >
                  <IconComponent size={16} className="text-accent flex-shrink-0" />
                  <span className="text-sm font-medium">{action.label}</span>
                </a>
              );
            })}
          </div>

          {/* Copy email strip */}
          <div className="mt-3 pt-3 border-t border-line">
            <button
              onClick={() => handleCopy(email)}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-white/[0.02] border border-line hover:border-line-hover text-[13px] transition-all duration-200 group"
            >
              <span className="font-mono text-fg-muted truncate">
                {email}
              </span>
              <span className="flex items-center gap-1.5 text-fg-muted group-hover:text-accent transition-colors flex-shrink-0 ml-3">
                {copied ? (
                  <>
                    <Check size={13} className="text-accent" />
                    <span className="text-accent text-[11px] font-medium">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span className="text-[11px]">Copy</span>
                  </>
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Terminal line */}
        <div className="text-center mt-5">
          <span className="font-mono text-[11px] text-fg-muted/40">
            {">"} open_to_opportunities = <span className="text-accent">true</span>
          </span>
        </div>
      </div>
    </motion.section>
  );
}
