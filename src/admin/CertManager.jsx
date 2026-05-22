// ─── Certification Manager ───
// LinkedIn-style credential management with image upload, ordering, skills tags.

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
import { Plus, Save, Trash2, ChevronLeft, EyeOff, ExternalLink } from "lucide-react";

const EMPTY = {
  name: "", issuer: "", issueDate: "",
  credentialId: "", credentialUrl: "",
  description: "", skills: [], imageUrl: "",
  featured: false, visible: true, order: 0,
};

export default function CertManager() {
  const [certs, setCerts] = useState([]);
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
      const q = query(collection(db, "certifications"), orderBy("order", "asc"));
      const snap = await getDocs(q);
      setCerts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch {
      toast.error("Failed to load certifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const startNew = () => {
    const next = { ...EMPTY, order: certs.length };
    setEditing(next);
    setOriginal(next);
  };

  const startEdit = (c) => {
    const edit = { ...EMPTY, ...c };
    setEditing(edit);
    setOriginal(edit);
  };

  const handleSave = async () => {
    if (!editing.name.trim()) { toast.error("Title is required"); return; }
    if (!editing.issuer.trim()) { toast.error("Issuer is required"); return; }
    setSaving(true);
    try {
      const { id, ...data } = editing;
      if (id) {
        await updateDoc(doc(db, "certifications", id), data);
        toast.success("Certification updated");
      } else {
        await addDoc(collection(db, "certifications"), data);
        toast.success("Certification added");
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
      await deleteDoc(doc(db, "certifications", deleteTarget));
      toast.success("Certification deleted");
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
        <span className="font-mono text-sm">Loading certifications...</span>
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

        {/* Image upload */}
        <div className="glass rounded-2xl p-6 shadow-glow-card">
          <ImageUpload
            label="Certificate Image"
            currentUrl={editing.imageUrl}
            storagePath="certificates"
            onUpload={update("imageUrl")}
          />
        </div>

        {/* Details */}
        <div className="glass rounded-2xl p-6 space-y-5 shadow-glow-card">
          <FormField label="Certificate Title" value={editing.name} onChange={update("name")} required placeholder="Microsoft AI Learning Path" />
          <FormField label="Issuing Organization" value={editing.issuer} onChange={update("issuer")} required placeholder="Microsoft" />
          <FormField label="Issue Date" value={editing.issueDate} onChange={update("issueDate")} required placeholder="May 2025" />
          <FormField label="Credential URL" type="url" value={editing.credentialUrl} onChange={update("credentialUrl")} placeholder="https://credly.com/..." />
          <FormField label="Credential ID" value={editing.credentialId} onChange={update("credentialId")} placeholder="Optional" help="Leave empty if not applicable" />
          <TagInput label="Skills" tags={editing.skills} onChange={update("skills")} placeholder="Cloud, AI, IAM..." />
          <FormField label="Description" type="textarea" value={editing.description} onChange={update("description")} placeholder="Optional internal notes" help="Not displayed on public portfolio" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label="Order" type="number" value={editing.order} onChange={(v) => update("order")(Number(v))} help="Lower = first" />
            <FormField label="Featured" type="toggle" value={editing.featured} onChange={update("featured")} />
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
          <h1 className="font-display font-bold text-2xl text-fg-primary">Certifications</h1>
          <p className="text-fg-muted text-sm mt-1">{certs.length} credential{certs.length !== 1 ? "s" : ""}</p>
        </div>
        <button
          onClick={startNew}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-accent text-white hover:bg-accent-hover shadow-glow transition-all duration-200"
        >
          <Plus size={14} /> Add Certification
        </button>
      </div>

      {certs.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center shadow-glow-card">
          <p className="text-fg-muted text-sm">No certifications yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {certs.map((c) => (
            <div
              key={c.id}
              onClick={() => startEdit(c)}
              className="glass p-4 shadow-glow-card hover:border-line-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                {c.imageUrl ? (
                  <img src={c.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0 border border-line" />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-white/[0.03] border border-line flex items-center justify-center shrink-0">
                    <span className="text-fg-muted/30 text-lg font-bold">{c.issuer?.[0]}</span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold text-fg-primary text-[15px] truncate">{c.name}</h3>
                    {!c.visible && <EyeOff size={12} className="text-fg-muted/40 shrink-0" />}
                  </div>
                  <p className="text-fg-muted text-xs truncate mt-0.5">{c.issuer} • {c.issueDate}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[10px] text-fg-muted/40">#{c.order}</span>
                  {c.credentialUrl && (
                    <a
                      href={c.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-lg text-fg-muted/40 hover:text-accent hover:bg-accent/10 transition-all"
                    >
                      <ExternalLink size={13} />
                    </a>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); setDeleteTarget(c.id); }}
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
        title="Delete Certification"
        message="This credential will be permanently removed."
        loading={deleting}
      />
    </div>
  );
}
