// ─── Skill Manager ───
// Category-based skill management with icon selector and visibility toggle.

import { useState, useEffect } from "react";
import {
  collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import FormField from "./components/FormField";
import TagInput from "./components/TagInput";
import ConfirmModal from "./components/ConfirmModal";
import { useUnsavedChanges } from "../hooks/useUnsavedChanges";
import toast, { Toaster } from "react-hot-toast";
import {
  Plus, Save, Trash2, ChevronLeft, EyeOff,
  Code, Brain, Laptop, Wrench, Database,
} from "lucide-react";

const ICONS = [
  { value: "code", label: "Code", Icon: Code },
  { value: "brain", label: "Brain / AI", Icon: Brain },
  { value: "laptop", label: "Laptop / Web", Icon: Laptop },
  { value: "wrench", label: "Wrench / Tools", Icon: Wrench },
  { value: "database", label: "Database", Icon: Database },
];

const EMPTY = {
  category: "", icon: "code", items: [],
  visible: true, order: 0,
};

export default function SkillManager() {
  const [skills, setSkills] = useState([]);
  const [editing, setEditing] = useState(null);
  const [original, setOriginal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const isDirty = editing !== null && original !== null && JSON.stringify(editing) !== JSON.stringify(original);
  useUnsavedChanges(isDirty);

  const load = async () => {
    try {
      const q = query(collection(db, "skills"), orderBy("order", "asc"));
      const snap = await getDocs(q);
      setSkills(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch {
      toast.error("Failed to load skills");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const startNew = () => {
    const next = { ...EMPTY, order: skills.length };
    setEditing(next);
    setOriginal(next);
  };

  const startEdit = (s) => {
    const edit = { ...EMPTY, ...s };
    setEditing(edit);
    setOriginal(edit);
  };

  const handleSave = async () => {
    if (!editing.category.trim()) { toast.error("Category name is required"); return; }
    setSaving(true);
    try {
      const { id, ...data } = editing;
      if (id) {
        await updateDoc(doc(db, "skills", id), data);
        toast.success("Skills updated");
      } else {
        await addDoc(collection(db, "skills"), data);
        toast.success("Category created");
      }
      setEditing(null);
      setOriginal(null);
      await load();
    } catch {
      toast.error("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, "skills", deleteTarget));
      toast.success("Category deleted");
      setDeleteTarget(null);
      await load();
    } catch {
      toast.error("Failed to delete");
    } finally {
      setDeleting(false);
    }
  };

  const goBack = () => {
    if (isDirty && !window.confirm("You have unsaved changes. Discard?")) return;
    setEditing(null);
    setOriginal(null);
  };

  const update = (key) => (val) => setEditing((f) => ({ ...f, [key]: val }));

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-fg-muted py-12 justify-center">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="font-mono text-sm">Loading skills...</span>
      </div>
    );
  }

  // ── Form View ──
  if (editing) {
    return (
      <div className="space-y-6">
        <Toaster position="top-right" toastOptions={{ className: "!bg-bg-card !text-fg-primary !border !border-line !text-sm" }} />

        <div className="flex items-center justify-between">
          <button onClick={goBack} className="flex items-center gap-1 text-fg-muted hover:text-fg-primary text-sm transition-colors">
            <ChevronLeft size={16} /> Back
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-accent text-white hover:bg-accent-hover shadow-glow disabled:opacity-40 transition-all duration-200"
          >
            <Save size={14} />
            {saving ? "Saving..." : "Save"}
          </button>
        </div>

        <div className="glass rounded-2xl p-6 space-y-5 shadow-glow-card">
          <FormField label="Category Name" value={editing.category} onChange={update("category")} required placeholder="Programming" />

          {/* Icon selector */}
          <div className="space-y-1.5">
            <label className="block font-mono text-[10px] text-fg-muted/60 tracking-[0.12em] uppercase">
              Icon
            </label>
            <div className="flex flex-wrap gap-2">
              {ICONS.map(({ value, label, Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => update("icon")(value)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all duration-200 ${
                    editing.icon === value
                      ? "border-accent/40 bg-accent/10 text-accent"
                      : "border-line bg-white/[0.02] text-fg-muted hover:border-line-hover hover:text-fg-secondary"
                  }`}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <TagInput label="Skills" tags={editing.items} onChange={update("items")} placeholder="Python, C++..." />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Order" type="number" value={editing.order} onChange={(v) => update("order")(Number(v))} help="Lower = first" />
            <FormField label="Visible" type="toggle" value={editing.visible} onChange={update("visible")} />
          </div>
        </div>

        {isDirty && <div className="text-xs text-amber-400/70 font-mono">● Unsaved changes</div>}
      </div>
    );
  }

  // ── List View ──
  return (
    <div className="space-y-6">
      <Toaster position="top-right" toastOptions={{ className: "!bg-bg-card !text-fg-primary !border !border-line !text-sm" }} />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-fg-primary">Skills</h1>
          <p className="text-fg-muted text-sm mt-1">{skills.length} categor{skills.length !== 1 ? "ies" : "y"}</p>
        </div>
        <button
          onClick={startNew}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-accent text-white hover:bg-accent-hover shadow-glow transition-all duration-200"
        >
          <Plus size={14} /> Add Category
        </button>
      </div>

      {skills.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center shadow-glow-card">
          <p className="text-fg-muted text-sm">No skill categories yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {skills.map((s) => {
            const iconDef = ICONS.find((i) => i.value === s.icon);
            const IconComp = iconDef?.Icon || Code;
            return (
              <div
                key={s.id}
                onClick={() => startEdit(s)}
                className="glass p-4 shadow-glow-card hover:border-line-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-white/[0.02] border border-line shrink-0">
                    <IconComp size={16} className="text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-semibold text-fg-primary text-[15px]">{s.category}</h3>
                      {!s.visible && <EyeOff size={12} className="text-fg-muted/40" />}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {(s.items || []).map((skill) => (
                        <span key={skill} className="tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[10px] text-fg-muted/40">#{s.order}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); setDeleteTarget(s.id); }}
                      className="p-1.5 rounded-lg text-fg-muted/30 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Category"
        message="All skills in this category will be removed."
        loading={deleting}
      />
    </div>
  );
}
