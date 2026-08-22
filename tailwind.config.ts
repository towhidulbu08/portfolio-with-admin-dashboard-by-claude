import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0E13", // editor background
        "ink-raised": "#11151C", // cards / raised panels
        line: "#1C2129", // hairlines, borders
        paper: "#E7E4DC", // primary text
        muted: "#8B92A3", // secondary text / comments
        signal: "#FF8A3D", // primary accent — terminal amber
        "signal-dim": "#7A431F",
        add: "#6FCF97", // git-diff green — used sparingly for "additions"
        del: "#F2777A", // git-diff red — used sparingly for warnings/removed
      },
      fontFamily: {
        mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "monospace"],
        sans: ["var(--font-sans)", "Inter", "ui-sans-serif", "system-ui"],
      },
      backgroundImage: {
        grid: "linear-gradient(#1C2129 1px, transparent 1px), linear-gradient(90deg, #1C2129 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        blink: { "0%,49%": { opacity: "1" }, "50%,100%": { opacity: "0" } },
        fadeUp: { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        fadeUp: "fadeUp 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
