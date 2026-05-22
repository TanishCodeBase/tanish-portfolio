/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Layered dark background system
        bg: {
          deep: "#020203",
          base: "#050506",
          surface: "#0A0A0F",
          card: "#12121A",
          elevated: "#16161F",
        },
        // Text hierarchy
        fg: {
          primary: "#EDEDEF",
          secondary: "#B2B7C2",
          muted: "#8A8F98",
          subtle: "rgba(255, 255, 255, 0.55)",
        },
        // Indigo accent system
        accent: {
          DEFAULT: "#5E6AD2",
          hover: "#6B76E5",
          muted: "#4F5ABF",
          glow: "rgba(94, 106, 210, 0.18)",
          "glow-strong": "rgba(94, 106, 210, 0.30)",
          border: "rgba(94, 106, 210, 0.35)",
        },
        // Border system
        line: {
          DEFAULT: "rgba(255, 255, 255, 0.06)",
          hover: "rgba(255, 255, 255, 0.10)",
          active: "rgba(94, 106, 210, 0.25)",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        "hero": ["4rem", { lineHeight: "1.05", letterSpacing: "-0.025em", fontWeight: "700" }],
        "hero-sm": ["2.625rem", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "section": ["2.25rem", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "700" }],
        "section-sm": ["1.75rem", { lineHeight: "1.2", letterSpacing: "-0.015em", fontWeight: "700" }],
      },
      boxShadow: {
        glow: "0 0 20px -4px rgba(94, 106, 210, 0.15)",
        "glow-lg": "0 0 40px -8px rgba(94, 106, 210, 0.20)",
        "glow-card": "0 4px 24px -4px rgba(0, 0, 0, 0.5), 0 0 20px -4px rgba(94, 106, 210, 0.08)",
      },
      borderRadius: {
        panel: "12px",
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
        120: "30rem",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
