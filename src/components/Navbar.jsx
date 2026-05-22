import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { GithubIcon } from "./icons";
import { CONFIG, NAV_LINKS } from "../data/portfolio";
import { useSettings } from "../hooks/useSettings";

export default function Navbar() {
  const { settings } = useSettings();
  const name = settings.name || CONFIG.name;
  const github = settings.github || CONFIG.github;
  const resumeUrl = settings.resumeUrl || CONFIG.resumeUrl;
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        setScrolled(currentY > 20);

        // Always show at top of page
        if (currentY <= 50) {
          setVisible(true);
        } else if (delta > 40) {
          // Scrolling DOWN past threshold — hide
          setVisible(false);
        } else if (delta < -10) {
          // Scrolling UP past threshold — show
          setVisible(true);
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleNavLinkClick = (e, href) => {
    if (href === "#") {
      e.preventDefault();
      setMobileOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (!href.startsWith("#")) return;

    e.preventDefault();
    setMobileOpen(false);

    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      // Small timeout to allow the body overflow lock to release
      // and allow the mobile drawer closing animation to start.
      setTimeout(() => {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 80);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      } ${
        scrolled
          ? "bg-bg-deep/85 backdrop-blur-xl border-b border-line shadow-lg shadow-black/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleNavLinkClick(e, "#")}
            className="flex items-center gap-2 group"
            aria-label="Home"
          >
            {/* Indigo dot mark */}
            <span className="w-2 h-2 rounded-full bg-accent group-hover:shadow-glow transition-shadow duration-300" />
            <span className="font-display font-semibold text-[15px] text-fg-primary tracking-tight">
              {name}
            </span>
            <span className="text-fg-muted font-normal text-[15px] hidden sm:inline">
              | Portfolio
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" role="navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link.href)}
                className="px-3.5 py-1.5 text-[13px] font-medium text-fg-muted hover:text-fg-primary rounded-md hover:bg-white/[0.04] transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-fg-muted hover:text-fg-primary hover:bg-white/[0.04] transition-all duration-200"
              aria-label="GitHub"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={resumeUrl}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12px] font-semibold text-fg-secondary border border-line hover:border-line-hover hover:text-fg-primary hover:bg-white/[0.03] transition-all duration-200"
            >
              <FileText size={12} />
              Resume
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-fg-muted hover:text-fg-primary hover:bg-white/[0.04] transition-all duration-200"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden overflow-hidden border-t border-line bg-bg-deep/95 backdrop-blur-xl"
          >
            <nav className="px-5 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className="block px-3 py-2.5 text-sm font-medium text-fg-secondary hover:text-fg-primary hover:bg-white/[0.04] rounded-lg transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-3 border-t border-line flex items-center gap-3">
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-fg-muted hover:text-fg-primary transition-colors"
                >
                  <GithubIcon size={15} />
                  GitHub
                </a>
                <a
                  href={resumeUrl}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-fg-muted hover:text-fg-primary transition-colors"
                >
                  <FileText size={15} />
                  Resume
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
