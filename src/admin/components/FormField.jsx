// ─── FormField ───
// Reusable labeled input/textarea with glass styling for admin forms.

export default function FormField({
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  required = false,
  rows = 3,
  className = "",
  help,
}) {
  const id = `field-${label.toLowerCase().replace(/\s+/g, "-")}`;

  const inputClasses =
    "w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-line text-sm text-fg-primary placeholder:text-fg-muted/30 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all duration-200";

  return (
    <div className={`space-y-1.5 ${className}`}>
      <label
        htmlFor={id}
        className="block font-mono text-[10px] text-fg-muted/60 tracking-[0.12em] uppercase"
      >
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>

      {type === "textarea" ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          rows={rows}
          className={`${inputClasses} resize-y min-h-[80px]`}
        />
      ) : type === "toggle" ? (
        <button
          type="button"
          onClick={() => onChange(!value)}
          className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
            value ? "bg-accent" : "bg-white/10"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
              value ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={inputClasses}
        />
      )}

      {help && (
        <p className="text-[11px] text-fg-muted/40">{help}</p>
      )}
    </div>
  );
}
