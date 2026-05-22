import { GithubIcon, LinkedinIcon } from "./icons";
import { CONFIG } from "../data/portfolio";
import { useSettings } from "../hooks/useSettings";

export default function Footer() {
  const { settings } = useSettings();
  const name = settings.name || CONFIG.name;
  const github = settings.github || CONFIG.github;
  const linkedin = settings.linkedin || CONFIG.linkedin;
  const resumeUrl = settings.resumeUrl || CONFIG.resumeUrl;
  return (
    <footer className="w-full border-t border-line mt-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-8 opacity-90">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left — identity */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-[13px] text-fg-muted/80 font-medium">
              {name}
            </span>
            <span className="text-[13px] text-fg-muted">
              — Portfolio
            </span>
          </div>

          {/* Right — links */}
          <div className="flex items-center gap-4">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg-muted hover:text-fg-primary transition-colors duration-200"
              aria-label="GitHub"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg-muted hover:text-fg-primary transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={15} />
            </a>
            <a
              href={resumeUrl}
              className="text-fg-muted hover:text-fg-primary text-[12px] font-medium transition-colors duration-200"
            >
              Resume
            </a>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-6 pt-5 border-t border-line text-center">
          <span className="font-mono text-[10px] text-fg-muted/40 tracking-wide">
            Built with React & TailwindCSS
          </span>
        </div>
      </div>
    </footer>
  );
}
