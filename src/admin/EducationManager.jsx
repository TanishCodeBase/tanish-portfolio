// ─── Education Manager ───
// Full CRUD for education entries with tags, dynamic CGPA status, and order.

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
import { Plus, Save, Trash2, ChevronLeft, EyeOff, GraduationCap } from "lucide-react";

const EMPTY = {
  institution: "", degree: "", year: "", description: "",
  current: false, statusTag: "", cgpa: "",
  focusTags: [], order: 0, visible: true,
};

export default function EducationManager() {
  const [education, setEducation] = useState([]);
  const [editing, setEditing] = useState(null); // null = list, object = form
  const [original, setOriginal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const isDirty = editing !== null && original !== null && JSON.stringify(editing) !== JSON.stringify(original);
  useUnsavedChanges(isDirty);

  const load = async () => {
    try {
      const q = query(collection(db, "education"), orderBy("order", "asc"));
      const snap = await getDocs(q);
      setEducation(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch {
      toast.error("Failed to load education entries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const startNew = () => {
    const next = { ...EMPTY, order: education.length + 1 };
    setEditing(next);
    setOriginal(next);
  };

  const startEdit = (e) => {
    const edit = { ...EMPTY, ...e };
    setEditing(edit);
    setOriginal(edit);
  };

  const handleSave = async () => {
    if (!editing.institution.trim()) { toast.error("Institution is required"); return; }
    if (!editing.year.trim()) { toast.error("Year is required"); return; }
    setSaving(true);
    try {
      const { id, ...data } = editing;
      if (id) {
        await updateDoc(doc(db, "education", id), data);
        toast.success("Education updated");
      } else {
        await addDoc(collection(db, "education"), data);
        toast.success("Education created");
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
      await deleteDoc(doc(db, "education", deleteTarget));
      toast.success("Education entry deleted");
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
        <span className="font-mono text-sm">Loading education...</span>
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
          <FormField label="Institution" value={editing.institution} onChange={update("institution")} required placeholder="SRM Institute of Science & Technology" />
          <FormField label="Degree" value={editing.degree} onChange={update("degree")} placeholder="B.Tech — Electronics & Communication Engineering" />
          <FormField label="Year" value={editing.year} onChange={update("year")} required placeholder="2024 — Present" />
          <FormField label="Description" type="textarea" value={editing.description} onChange={update("description")} placeholder="Describe your studies..." />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Academic Status Tag" value={editing.statusTag} onChange={update("statusTag")} placeholder="3RD YEAR / 4TH YEAR / GRADUATED" help="Shown as badge next to year" />
            <FormField label="CGPA" value={editing.cgpa} onChange={update("cgpa")} placeholder="9.25" help="Leave blank if not applicable" />
          </div>

          <TagInput label="Focus Tags" tags={editing.focusTags} onChange={update("focusTags")} placeholder="AI, Data Science, Web Dev..." />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label="Order" type="number" value={editing.order} onChange={(v) => update("order")(Number(v))} help="Lower = first" />
            <FormField label="Current" type="toggle" value={editing.current} onChange={update("current")} />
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
          <h1 className="font-display font-bold text-2xl text-fg-primary">Education</h1>
          <p className="text-fg-muted text-sm mt-1">{education.length} entry{education.length !== 1 ? "ies" : ""}</p>
        </div>
        <button
          onClick={startNew}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-accent text-white hover:bg-accent-hover shadow-glow transition-all duration-200"
        >
          <Plus size={14} /> Add Entry
        </button>
      </div>

      {education.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center shadow-glow-card">
          <p className="text-fg-muted text-sm">No education entries yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {education.map((e) => (
            <div
              key={e.id}
              onClick={() => startEdit(e)}
              className="glass p-4 shadow-glow-card hover:border-line-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-white/[0.02] border border-line shrink-0">
                  <GraduationCap size={16} className="text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold text-fg-primary text-[15px] truncate">{e.institution}</h3>
                    {e.current && <span className="tag-accent text-[9px] font-bold py-0.5 uppercase tracking-wider">CURRENT</span>}
                    {!e.visible && <EyeOff size={12} className="text-fg-muted/40 shrink-0" />}
                  </div>
                  <p className="text-fg-muted text-xs truncate mt-0.5">
                    {e.degree ? `${e.degree} • ` : ""}{e.year}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {e.statusTag && (
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/[0.08] text-fg-muted uppercase font-bold tracking-wider">
                        {e.statusTag}
                      </span>
                    )}
                    {e.cgpa && (
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/30 text-emerald-400 font-bold uppercase tracking-wider">
                        CGPA {e.cgpa}
                      </span>
                    )}
                    {(e.focusTags || []).map((tag) => (
                      <span key={tag} className="tag text-[9px] px-1.5 py-0.5">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[10px] text-fg-muted/40">#{e.order}</span>
                  <button
                    onClick={(event) => { event.stopPropagation(); setDeleteTarget(e.id); }}
                    className="p-1.5 rounded-lg text-fg-muted/30 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Education Entry"
        message="This education milestone will be permanently removed from your portfolio."
        loading={deleting}
      />
    </div>
  );
}
