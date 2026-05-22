// ─── Admin Home ───
// Quick-action cards + JSON export backup.

import { useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import toast, { Toaster } from "react-hot-toast";
import {
  Pencil, FolderOpen, Award, Wrench, FileText, Settings,
  Download, GraduationCap,
} from "lucide-react";

const ACTIONS = [
  { label: "Edit Hero", desc: "Name, role, description, typing text", to: "/admin/hero", icon: Pencil },
  { label: "Projects", desc: "Add, edit, reorder projects", to: "/admin/projects", icon: FolderOpen },
  { label: "Certifications", desc: "LinkedIn-style credentials", to: "/admin/certifications", icon: Award },
  { label: "Skills", desc: "Categories and technologies", to: "/admin/skills", icon: Wrench },
  { label: "Education", desc: "Manage education timeline entries", to: "/admin/education", icon: GraduationCap },
  { label: "Resume", desc: "PDF upload, auto-replace", to: "/admin/resume", icon: FileText },
  { label: "Settings", desc: "Email, links, availability", to: "/admin/settings", icon: Settings },
];

async function exportBackup() {
  try {
    const backup = {};

    // Settings
    const settingsSnap = await getDoc(doc(db, "settings", "main"));
    backup.settings = settingsSnap.exists() ? settingsSnap.data() : {};

    // Collections
    for (const name of ["projects", "certifications", "skills", "education"]) {
      const snap = await getDocs(collection(db, name));
      backup[name] = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    }

    // Download
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `portfolio-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    toast.success("Backup exported");
  } catch {
    toast.error("Export failed");
  }
}

export default function AdminHome() {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    await exportBackup();
    setExporting(false);
  };

  return (
    <div className="space-y-8">
      <Toaster position="top-right" toastOptions={{ className: "!bg-bg-card !text-fg-primary !border !border-line !text-sm" }} />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-fg-primary">Dashboard</h1>
          <p className="text-fg-muted text-sm mt-1">Manage your portfolio content.</p>
        </div>
        <button
          onClick={handleExport}
          disabled={exporting}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-fg-muted hover:text-fg-primary border border-line hover:border-line-hover hover:bg-white/[0.04] disabled:opacity-40 transition-all duration-200"
        >
          <Download size={13} />
          {exporting ? "Exporting..." : "Export Backup"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.to}
              to={action.to}
              className="glass p-5 shadow-glow-card group hover:-translate-y-1 hover:border-line-hover transition-all duration-200 block"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-white/[0.02] border border-line group-hover:border-accent/20 group-hover:bg-accent/[0.04] transition-all duration-200">
                  <Icon size={16} className="text-accent" />
                </div>
                <h3 className="font-display font-semibold text-[15px] text-fg-primary">
                  {action.label}
                </h3>
              </div>
              <p className="text-fg-muted text-xs">{action.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
