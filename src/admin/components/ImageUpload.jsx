// ─── ImageUpload ───
// Drag-and-drop image upload with preview.
// Uploads to Firebase Storage and returns the download URL.

import { useState, useRef } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../../lib/firebase";
import { Upload, X, Image as ImageIcon } from "lucide-react";

export default function ImageUpload({
  label,
  currentUrl = "",
  storagePath,
  onUpload,
  accept = "image/jpeg,image/png,image/webp",
  required = false,
}) {
  const [preview, setPreview] = useState(currentUrl);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;

    // Preview immediately
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);

    // Upload to Firebase Storage
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const filename = `${Date.now()}.${ext}`;
      const storageRef = ref(storage, `${storagePath}/${filename}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      onUpload(url);
    } catch (err) {
      console.error("[ImageUpload]", err);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleFile(file);
    }
  };

  const handleChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const clearImage = () => {
    setPreview("");
    onUpload("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="space-y-1.5">
      <label className="block font-mono text-[10px] text-fg-muted/60 tracking-[0.12em] uppercase">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>

      {preview ? (
        <div className="relative group rounded-lg overflow-hidden border border-line bg-white/[0.02]">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-40 object-cover"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-medium hover:bg-white/20 transition-colors"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={clearImage}
              className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
          {uploading && (
            <div className="absolute inset-0 bg-bg-deep/80 flex items-center justify-center">
              <div className="flex items-center gap-2 text-accent text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Uploading...
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => inputRef.current?.click()}
          className={`flex flex-col items-center justify-center gap-2 py-8 rounded-lg border-2 border-dashed cursor-pointer transition-all duration-200 ${
            dragOver
              ? "border-accent/50 bg-accent/5"
              : "border-line hover:border-line-hover hover:bg-white/[0.02]"
          }`}
        >
          {uploading ? (
            <div className="flex items-center gap-2 text-accent text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Uploading...
            </div>
          ) : (
            <>
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-line">
                <Upload size={18} className="text-fg-muted" />
              </div>
              <div className="text-center">
                <p className="text-fg-secondary text-xs font-medium">
                  Drop image or click to upload
                </p>
                <p className="text-fg-muted/40 text-[10px] mt-0.5">
                  JPG, PNG, WebP
                </p>
              </div>
            </>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
