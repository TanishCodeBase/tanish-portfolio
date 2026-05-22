import { Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { CONFIG } from "../data/portfolio";
import { useSettings } from "../hooks/useSettings";

export default function ProfileSidebar() {
  const { settings } = useSettings();
  const name = settings.name || CONFIG.name;
  const identity = settings.identity || CONFIG.identity;
  const email = settings.email || CONFIG.email;
  const github = settings.github || CONFIG.github;
  const linkedin = settings.linkedin || CONFIG.linkedin;
  const resumeUrl = settings.resumeUrl || CONFIG.resumeUrl;
  const availability = settings.availability || "Open to Internships";
  const currentFocus = settings.currentFocus || "AI + DATA + SOFTWARE";

  // Split identity for display (e.g. "ECE Student • AI & Data Science")
  const identityParts = identity.split("•").map((s) => s.trim());

  const quickLinks = [
    { label: "GitHub", href: github, icon: GithubIcon, external: true },
    { label: "LinkedIn", href: linkedin, icon: LinkedinIcon, external: true },
    { label: "Resume", href: resumeUrl, icon: FileText, external: false },
    { label: "Email", href: `mailto:${email}`, icon: Mail, external: false },
  ];

  return (
    <aside className="hidden lg:block w-[270px] shrink-0">
      <div className="sticky top-[110px]">
        <div className="glass shadow-glow-card rounded-2xl px-5 py-5 space-y-5">
          {/* Identity */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="font-display font-bold text-lg text-fg-primary tracking-tight">
                {name}
              </span>
            </div>
            <div className="space-y-0.5">
              {identityParts.map((part) => (
                <p key={part} className="text-[13px] text-fg-secondary font-medium">
                  {part}
                </p>
              ))}
            </div>
            <p className="text-[11px] text-fg-muted/60 font-mono tracking-wide">
              {identity}
            </p>
          </div>

          {/* Availability */}
          <div className="flex items-center gap-2">
            <span className="w-[6px] h-[6px] rounded-full bg-emerald-400/80" />
            <span className="text-[11px] text-fg-muted font-medium">
              {availability}
            </span>
          </div>

          {/* Divider */}
          <div className="border-t border-line" />

          {/* Quick links */}
          <div className="space-y-1">
            {quickLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] text-fg-muted hover:text-fg-primary hover:bg-white/[0.04] hover:-translate-y-[2px] transition-all duration-200"
                >
                  <IconComponent size={14} className="text-accent flex-shrink-0" />
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Divider */}
          <div className="border-t border-line" />

          {/* Terminal metadata */}
          <div className="font-mono text-[10px] text-fg-muted/35 tracking-wide">
            BUILDING / {currentFocus.replace(/\s*\+\s*/g, " + ")}
          </div>
        </div>
      </div>
    </aside>
  );
}
