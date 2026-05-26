/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      backgroundColor: {
        background: "var(--bg-background)",
        surface: "var(--bg-surface)",
        "surface-secondary": "var(--bg-surface-secondary)",
        popover: "var(--bg-popover)",
        overlay: "var(--bg-overlay)",
        muted: "var(--bg-muted)",
        primary: "var(--bg-primary)",
        secondary: "var(--bg-secondary)",
        accent: "var(--bg-accent)",
        success: "var(--bg-success)",
        warning: "var(--bg-warning)",
        error: "var(--bg-error)",
        info: "var(--bg-info)",
        "primary-hover": "var(--bg-primary-hover)",
        "primary-active": "var(--bg-primary-active)",
        "primary-disabled": "var(--bg-primary-disabled)",
        "surface-hover": "var(--bg-surface-hover)",
        "surface-selected": "var(--bg-surface-selected)"
      },
      textColor: {
        text: "var(--text-text)",
        muted: "var(--text-muted)",
        placeholder: "var(--text-placeholder)",
        inverse: "var(--text-inverse)",
        link: "var(--text-link)",
        primary: "var(--text-primary)",
        success: "var(--text-success)",
        warning: "var(--text-warning)",
        destructive: "var(--text-destructive)",
        info: "var(--text-info)"
      },
      borderColor: {
        border: "var(--border-border)",
        input: "var(--border-input)",
        focus: "var(--border-focus)"
      },
      ringColor: {
        ring: "var(--ring-ring)"
      },
      fontFamily: {
        title: ["var(--font-h1)", "sans-serif"],
        mono: ["var(--font-h2)", "monospace"],
        sans: ["var(--font-p)", "sans-serif"]
      },
      boxShadow: {
        tema: "0 22px 70px color-mix(in srgb, var(--bg-primary) 22%, transparent)"
      },
      animation: {
        shimmer: "shimmer 2s infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
    }
  },
  plugins: []
};
