// ─── TagInput ───
// Multi-tag input component. Type text and press Enter to add tags.
// Click X on a tag to remove it.

import { useState } from "react";
import { X } from "lucide-react";

export default function TagInput({
  label,
  tags = [],
  onChange,
  placeholder = "Type and press Enter",
  required = false,
}) {
  const [input, setInput] = useState("");

  const addTag = () => {
    const trimmed = input.trim();
    if (trimmed && !tags.includes(trimmed)) {
      onChange([...tags, trimmed]);
    }
    setInput("");
  };

  const removeTag = (idx) => {
    onChange(tags.filter((_, i) => i !== idx));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
    // Backspace on empty input removes last tag
    if (e.key === "Backspace" && !input && tags.length > 0) {
      removeTag(tags.length - 1);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block font-mono text-[10px] text-fg-muted/60 tracking-[0.12em] uppercase">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>

      <div className="flex flex-wrap gap-1.5 p-2.5 rounded-lg bg-white/[0.03] border border-line focus-within:border-accent/50 focus-within:ring-1 focus-within:ring-accent/20 transition-all duration-200 min-h-[42px]">
        {tags.map((tag, idx) => (
          <span
            key={`${tag}-${idx}`}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-accent/10 border border-accent/20 text-accent text-[12px] font-medium"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(idx)}
              className="hover:text-red-400 transition-colors p-0.5"
              aria-label={`Remove ${tag}`}
            >
              <X size={10} />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addTag}
          placeholder={tags.length === 0 ? placeholder : ""}
          className="flex-1 min-w-[100px] bg-transparent border-none outline-none text-sm text-fg-primary placeholder:text-fg-muted/30"
        />
      </div>
    </div>
  );
}
