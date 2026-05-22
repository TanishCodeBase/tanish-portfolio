// ─── Admin Layout ───
// Desktop: left sticky sidebar + content area
// Mobile: hamburger drawer
// Premium dark glass aesthetic matching portfolio

import "./admin.css";
import { useState } from "react";
import { Outlet, NavLink, Link, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";
import {
  Pencil,
  FolderOpen,
  Award,
  Wrench,
  FileText,
  Settings,
  LogOut,
  ArrowLeft,
  LayoutDashboard,
  Menu,
  X,
  GraduationCap,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", to: "/admin", icon: LayoutDashboard, end: true },
  { label: "Hero", to: "/admin/hero", icon: Pencil },
  { label: "Skills", to: "/admin/skills", icon: Wrench },
  { label: "Education", to: "/admin/education", icon: GraduationCap },
  { label: "Projects", to: "/admin/projects", icon: FolderOpen },
  { label: "Certifications", to: "/admin/certifications", icon: Award },
  { label: "Resume", to: "/admin/resume", icon: FileText },
  { label: "Settings", to: "/admin/settings", icon: Settings },
];

function SidebarNav({ onItemClick }) {
  return (
    <nav className="space-y-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onItemClick}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-accent/10 text-accent border border-accent/20"
                  : "text-fg-muted hover:text-fg-primary hover:bg-white/[0.04] border border-transparent"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={16}
                  className={isActive ? "text-accent" : "text-fg-muted group-hover:text-fg-secondary"}
                />
                {item.label}
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" />
                )}
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}

export default function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="min-h-screen bg-bg-deep text-fg-primary">
      {/* ── Mobile Top Bar ── */}
      <header className="lg:hidden sticky top-0 z-50 bg-bg-deep/90 backdrop-blur-xl border-b border-line">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="font-display font-semibold text-sm">Admin</span>
          </div>
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-2 rounded-lg text-fg-muted hover:text-fg-primary hover:bg-white/[0.04] transition-colors"
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>
        </div>
      </header>

      {/* ── Mobile Drawer Overlay ── */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Drawer panel */}
          <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-bg-deep border-r border-line p-5 flex flex-col animate-slide-in">
            {/* Drawer header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span className="font-display font-semibold text-sm">Admin</span>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded-lg text-fg-muted hover:text-fg-primary hover:bg-white/[0.04] transition-colors"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>

            {/* Nav */}
            <SidebarNav onItemClick={() => setDrawerOpen(false)} />

            {/* Drawer footer */}
            <div className="mt-auto pt-4 border-t border-line space-y-2">
              <Link
                to="/"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-fg-muted hover:text-fg-primary hover:bg-white/[0.04] transition-colors"
              >
                <ArrowLeft size={14} />
                Back to Portfolio
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-fg-muted hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 w-full text-left"
              >
                <LogOut size={14} />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Desktop Layout ── */}
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col lg:w-[260px] lg:shrink-0 border-r border-line bg-bg-deep/50 sticky top-0 h-screen">
          {/* Sidebar header */}
          <div className="p-5 border-b border-line">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="font-display font-bold text-[15px] text-fg-primary tracking-tight">
                Portfolio Admin
              </span>
            </div>
            <p className="text-[11px] text-fg-muted/50 font-mono mt-1 tracking-wide">
              CONTENT MANAGER
            </p>
          </div>

          {/* Nav */}
          <div className="flex-1 overflow-y-auto p-4">
            <SidebarNav />
          </div>

          {/* Sidebar footer */}
          <div className="p-4 border-t border-line space-y-1">
            <Link
              to="/"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-fg-muted hover:text-fg-primary hover:bg-white/[0.04] transition-colors"
            >
              <ArrowLeft size={14} />
              Back to Portfolio
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-fg-muted hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 w-full text-left"
            >
              <LogOut size={14} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <div className="max-w-4xl mx-auto px-5 md:px-8 py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
