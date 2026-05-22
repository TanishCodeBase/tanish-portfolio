// ─── Hero Manager ───
// Edit name, role, description, rotating terminal texts, focus items.

import { useState, useEffect } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import FormField from "./components/FormField";
import ImageUpload from "./components/ImageUpload";
import { useUnsavedChanges } from "../hooks/useUnsavedChanges";
import toast, { Toaster } from "react-hot-toast";
import { Save, Plus, X, GripVertical } from "lucide-react";

function ArrayEditor({ label, items, onChange, placeholder = "Add item..." }) {
  const [input, setInput] = useState("");

  const add = () => {
    const v = input.trim();
    if (v) {
      onChange([...items, v]);
      setInput("");
    }
  };

  const remove = (idx) => onChange(items.filter((_, i) => i !== idx));

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      add();
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block font-mono text-[10px] text-fg-muted/60 tracking-[0.12em] uppercase">
        {label}
      </label>
      <div className="space-y-1.5">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.02] border border-line group"
          >
            <GripVertical size={12} className="text-fg-muted/30 shrink-0" />
            <span className="flex-1 text-sm text-fg-primary truncate">{item}</span>
            <button
              type="button"
              onClick={() => remove(idx)}
              className="p-0.5 text-fg-muted/40 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 px-3.5 py-2 rounded-lg bg-white/[0.03] border border-line text-sm text-fg-primary placeholder:text-fg-muted/30 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all duration-200"
        />
        <button
          type="button"
          onClick={add}
          className="px-3 py-2 rounded-lg border border-line hover:border-accent/30 hover:bg-accent/5 text-fg-muted hover:text-accent transition-all duration-200"
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

export default function HeroManager() {
  const [form, setForm] = useState({
    name: "",
    identity: "",
    heroDescription: "",
    rotatingTexts: [],
    focusItems: [],
    currentFocus: "",
    portraitUrl: "",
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
            name: d.name || "",
            identity: d.identity || "",
            heroDescription: d.heroDescription || "",
            rotatingTexts: d.rotatingTexts || [],
            focusItems: d.focusItems || [],
            currentFocus: d.currentFocus || "",
            portraitUrl: d.portraitUrl || "",
          };
          setForm(loaded);
          setOriginal(loaded);
        }
      } catch {
        toast.error("Failed to load hero data");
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
      toast.success("Hero section saved");
    } catch {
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
        <span className="font-mono text-sm">Loading...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Toaster position="top-right" toastOptions={{ className: "!bg-bg-card !text-fg-primary !border !border-line !text-sm" }} />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-fg-primary">Hero Section</h1>
          <p className="text-fg-muted text-sm mt-1">Name, role, description, and terminal texts.</p>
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

      {/* Identity */}
      <div className="glass rounded-2xl p-6 space-y-5 shadow-glow-card">
        <FormField label="Name" value={form.name} onChange={update("name")} placeholder="Tanish" />
        <FormField label="Role / Identity" value={form.identity} onChange={update("identity")} placeholder="ECE Student • AI & Data Science" />
        <FormField label="Hero Description" type="textarea" rows={4} value={form.heroDescription} onChange={update("heroDescription")} placeholder="I'm a 3rd-year student..." />
        <FormField label="Current Focus Label" value={form.currentFocus} onChange={update("currentFocus")} placeholder="AI + DATA + SOFTWARE" help="Displayed in sidebar" />
        
        <ImageUpload
          label="Portrait Image"
          currentUrl={form.portraitUrl}
          storagePath="settings"
          onUpload={update("portraitUrl")}
        />
      </div>

      {/* Rotating texts */}
      <div className="glass rounded-2xl p-6 shadow-glow-card">
        <ArrayEditor
          label="Terminal Rotating Texts"
          items={form.rotatingTexts}
          onChange={update("rotatingTexts")}
          placeholder="Add a rotating phrase..."
        />
      </div>

      {/* Focus items */}
      <div className="glass rounded-2xl p-6 shadow-glow-card">
        <ArrayEditor
          label="Current Focus Items"
          items={form.focusItems}
          onChange={update("focusItems")}
          placeholder="Add focus area..."
        />
      </div>

      {isDirty && (
        <div className="text-xs text-amber-400/70 font-mono">
          ● Unsaved changes
        </div>
      )}
    </div>
  );
}
