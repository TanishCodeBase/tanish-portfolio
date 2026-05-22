// ─── Project Manager ───
// Full CRUD for projects with image upload, ordering, featured/visibility toggles.

import { useState, useEffect } from "react";
import {
  collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import FormField from "./components/FormField";
import TagInput from "./components/TagInput";
import ImageUpload from "./components/ImageUpload";
import ConfirmModal from "./components/ConfirmModal";
import { useUnsavedChanges } from "../hooks/useUnsavedChanges";
import toast, { Toaster } from "react-hot-toast";
import { Plus, Save, Trash2, ChevronLeft, Eye, EyeOff, Star } from "lucide-react";

const EMPTY = {
  title: "", tagline: "", problem: "", overview: "",
  features: [], stack: [], status: "",
  github: "", liveUrl: "", imageUrl: "",
  featured: false, visible: true, order: 0,
};

export default function ProjectManager() {
  const [projects, setProjects] = useState([]);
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
      const q = query(collection(db, "projects"), orderBy("order", "asc"));
      const snap = await getDocs(q);
      setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch {
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const startNew = () => {
    const next = { ...EMPTY, order: projects.length };
    setEditing(next);
    setOriginal(next);
  };

  const startEdit = (p) => {
    const edit = { ...EMPTY, ...p };
    setEditing(edit);
    setOriginal(edit);
  };

  const handleSave = async () => {
    if (!editing.title.trim()) { toast.error("Title is required"); return; }
    setSaving(true);
    try {
      const { id, ...data } = editing;
      if (id) {
        await updateDoc(doc(db, "projects", id), data);
        toast.success("Project updated");
      } else {
        await addDoc(collection(db, "projects"), data);
        toast.success("Project created");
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
      await deleteDoc(doc(db, "projects", deleteTarget));
      toast.success("Project deleted");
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
        <span className="font-mono text-sm">Loading projects...</span>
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
          <FormField label="Title" value={editing.title} onChange={update("title")} required placeholder="VaultSentinel" />
          <FormField label="Tagline" value={editing.tagline} onChange={update("tagline")} placeholder="Short description" />
          <FormField label="Problem Statement" type="textarea" value={editing.problem} onChange={update("problem")} />
          <FormField label="Overview / Approach" type="textarea" value={editing.overview} onChange={update("overview")} />
          <TagInput label="Features" tags={editing.features} onChange={update("features")} placeholder="Add feature..." />
          <TagInput label="Tech Stack" tags={editing.stack} onChange={update("stack")} placeholder="React, Python..." />
          <FormField label="Status" value={editing.status} onChange={update("status")} placeholder="In Active Development" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="GitHub URL" type="url" value={editing.github} onChange={update("github")} />
            <FormField label="Live Demo URL" type="url" value={editing.liveUrl} onChange={update("liveUrl")} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label="Order" type="number" value={editing.order} onChange={(v) => update("order")(Number(v))} help="Lower = first" />
            <FormField label="Featured" type="toggle" value={editing.featured} onChange={update("featured")} />
            <FormField label="Visible" type="toggle" value={editing.visible} onChange={update("visible")} />
          </div>
        </div>

        <div className="glass rounded-2xl p-6 shadow-glow-card">
          <ImageUpload
            label="Project Image"
            currentUrl={editing.imageUrl}
            storagePath="projects"
            onUpload={update("imageUrl")}
          />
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
          <h1 className="font-display font-bold text-2xl text-fg-primary">Projects</h1>
          <p className="text-fg-muted text-sm mt-1">{projects.length} project{projects.length !== 1 ? "s" : ""}</p>
        </div>
        <button
          onClick={startNew}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-accent text-white hover:bg-accent-hover shadow-glow transition-all duration-200"
        >
          <Plus size={14} /> Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center shadow-glow-card">
          <p className="text-fg-muted text-sm">No projects yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => (
            <div
              key={p.id}
              onClick={() => startEdit(p)}
              className="glass p-4 shadow-glow-card hover:border-line-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                {p.imageUrl && (
                  <img src={p.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0 border border-line" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold text-fg-primary text-[15px] truncate">{p.title}</h3>
                    {p.featured && <Star size={12} className="text-accent shrink-0" fill="currentColor" />}
                    {!p.visible && <EyeOff size={12} className="text-fg-muted/40 shrink-0" />}
                  </div>
                  <p className="text-fg-muted text-xs truncate mt-0.5">{p.tagline}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[10px] text-fg-muted/40">#{p.order}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); setDeleteTarget(p.id); }}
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
        title="Delete Project"
        message="This project will be permanently removed from your portfolio."
        loading={deleting}
      />
    </div>
  );
}
