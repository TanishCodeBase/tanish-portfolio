// ─── Settings Manager ───
// Global settings: email, GitHub, LinkedIn, availability.
// Changes propagate to Sidebar, Footer, Contact, Navbar.

import { useState, useEffect } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import FormField from "./components/FormField";
import { useUnsavedChanges } from "../hooks/useUnsavedChanges";
import toast, { Toaster } from "react-hot-toast";
import { Save } from "lucide-react";

const FIELDS = [
  { key: "email", label: "Email", type: "email", placeholder: "you@email.com" },
  { key: "github", label: "GitHub URL", type: "url", placeholder: "https://github.com/..." },
  { key: "linkedin", label: "LinkedIn URL", type: "url", placeholder: "https://linkedin.com/in/..." },
  { key: "availability", label: "Availability Status", placeholder: "Open to Internships" },
];

export default function SettingsManager() {
  const [form, setForm] = useState({
    email: "",
    github: "",
    linkedin: "",
    availability: "",
  });
  const [original, setOriginal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const isDirty = original !== null && JSON.stringify(form) !== JSON.stringify(original);
  useUnsavedChanges(isDirty);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDoc(doc(db, "settings", "main"));
        if (snap.exists()) {
          const d = snap.data();
          const loaded = {
            email: d.email || "",
            github: d.github || "",
            linkedin: d.linkedin || "",
            availability: d.availability || "",
          };
          setForm(loaded);
          setOriginal(loaded);
        }
      } catch (err) {
        toast.error("Failed to load settings");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await setDoc(doc(db, "settings", "main"), form, { merge: true });
      setOriginal({ ...form });
      toast.success("Settings saved");
    } catch (err) {
      toast.error("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const update = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-fg-muted py-12 justify-center">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="font-mono text-sm">Loading settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Toaster position="top-right" toastOptions={{ className: "!bg-bg-card !text-fg-primary !border !border-line !text-sm" }} />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-fg-primary">Settings</h1>
          <p className="text-fg-muted text-sm mt-1">Global portfolio links and availability.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving || !isDirty}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-accent text-white hover:bg-accent-hover shadow-glow disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
        >
          <Save size={14} />
          {saving ? "Saving..." : "Save"}
        </button>
      </div>

      <div className="glass rounded-2xl p-6 space-y-5 shadow-glow-card">
        {FIELDS.map((f) => (
          <FormField
            key={f.key}
            label={f.label}
            type={f.type || "text"}
            value={form[f.key]}
            onChange={update(f.key)}
            placeholder={f.placeholder}
          />
        ))}
      </div>

      {isDirty && (
        <div className="text-xs text-amber-400/70 font-mono">
          ● Unsaved changes
        </div>
      )}
    </div>
  );
}
