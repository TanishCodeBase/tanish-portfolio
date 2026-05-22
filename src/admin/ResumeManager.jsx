// ─── Resume Manager ───
// PDF upload to Firebase Storage. Auto-replaces previous resume.

import { useState, useEffect, useRef } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { storage, db } from "../lib/firebase";
import { useUnsavedChanges } from "../hooks/useUnsavedChanges";
import toast, { Toaster } from "react-hot-toast";
import { Upload, FileText, ExternalLink, Trash2 } from "lucide-react";

export default function ResumeManager() {
  const [resumeUrl, setResumeUrl] = useState("");
  const [uploadDate, setUploadDate] = useState("");
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDoc(doc(db, "settings", "main"));
        if (snap.exists()) {
          const d = snap.data();
          setResumeUrl(d.resumeUrl || "");
          setUploadDate(d.resumeUploadDate || "");
        }
      } catch {
        toast.error("Failed to load resume info");
      }
    })();
  }, []);

  const handleFile = async (file) => {
    if (!file) return;
    if (file.type !== "application/pdf") {
      toast.error("Only PDF files are accepted");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File must be under 10 MB");
      return;
    }

    setUploading(true);
    try {
      const storageRef = ref(storage, "resume/resume.pdf");
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      const now = new Date().toISOString().split("T")[0];

      await setDoc(doc(db, "settings", "main"), {
        resumeUrl: url,
        resumeUploadDate: now,
      }, { merge: true });

      setResumeUrl(url);
      setUploadDate(now);
      toast.success("Resume uploaded successfully");
    } catch (err) {
      console.error(err);
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const clearResume = async () => {
    try {
      await setDoc(doc(db, "settings", "main"), {
        resumeUrl: "",
        resumeUploadDate: "",
      }, { merge: true });
      setResumeUrl("");
      setUploadDate("");
      toast.success("Resume link removed");
    } catch {
      toast.error("Failed to remove");
    }
  };

  return (
    <div className="space-y-6">
      <Toaster position="top-right" toastOptions={{ className: "!bg-bg-card !text-fg-primary !border !border-line !text-sm" }} />

      <div>
        <h1 className="font-display font-bold text-2xl text-fg-primary">Resume</h1>
        <p className="text-fg-muted text-sm mt-1">Upload your resume PDF. Replaces the previous version automatically.</p>
      </div>

      {/* Current resume */}
      {resumeUrl && (
        <div className="glass rounded-2xl p-5 shadow-glow-card">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-accent/10 border border-accent/20">
              <FileText size={22} className="text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-semibold text-fg-primary text-[15px]">Resume.pdf</h3>
              {uploadDate && (
                <p className="text-fg-muted text-xs mt-0.5">Uploaded: {uploadDate}</p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-fg-muted hover:text-accent hover:bg-accent/10 border border-line hover:border-accent/20 transition-all"
                title="Preview"
              >
                <ExternalLink size={14} />
              </a>
              <button
                onClick={clearResume}
                className="p-2 rounded-lg text-fg-muted/40 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all"
                title="Remove"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload area */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onClick={() => inputRef.current?.click()}
        className={`glass rounded-2xl shadow-glow-card flex flex-col items-center justify-center gap-3 py-16 cursor-pointer transition-all duration-200 ${
          dragOver ? "border-accent/50 bg-accent/5" : "hover:border-line-hover"
        }`}
      >
        {uploading ? (
          <div className="flex items-center gap-2 text-accent text-sm font-mono">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Uploading...
          </div>
        ) : (
          <>
            <div className="p-3 rounded-xl bg-white/[0.03] border border-line">
              <Upload size={22} className="text-fg-muted" />
            </div>
            <div className="text-center">
              <p className="text-fg-secondary text-sm font-medium">
                {resumeUrl ? "Upload new resume to replace" : "Drop your resume PDF here"}
              </p>
              <p className="text-fg-muted/40 text-xs mt-1">
                PDF only, max 10 MB
              </p>
            </div>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
