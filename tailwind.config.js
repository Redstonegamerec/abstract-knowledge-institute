export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        midnight: "#162538",
        navy: "#1D2F45",
        graphite: "#2B2925",
        muted: "#6B655C",
        steel: "#6B655C",
        surface: "#FFFDF8",
        chalk: "#ffffff",
        pearl: "#F7F1E6",
        cloud: "#FFFDF8",
        electric: "#1D2F45",
        cyan: "#B88945",
        gold: "#B88945",
        mint: "#4D7C62",
        "gold-soft": "#E8D4B5",
        line: "rgba(17, 17, 17, 0.12)",
      },
      boxShadow: {
        premium: "0 28px 80px rgba(29, 47, 69, 0.13)",
        glow: "0 18px 50px rgba(184, 137, 69, 0.18)",
        gold: "0 18px 45px rgba(184, 137, 69, 0.18)",
        soft: "0 16px 42px rgba(17, 17, 17, 0.08)",
      },
      fontFamily: {
        display: [
          "Fraunces",
          "Georgia",
          "ui-serif",
          "serif",
        ],
        sans: [
          "Manrope",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "precision-grid":
          "linear-gradient(rgba(17, 17, 17, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(17, 17, 17, 0.055) 1px, transparent 1px)",
        "scan-lines":
          "linear-gradient(120deg, rgba(184, 137, 69, 0.16), transparent 32%, rgba(29, 47, 69, 0.08) 72%, transparent)",
        "light-orbit":
          "linear-gradient(135deg, rgba(255, 253, 248, 0.98) 0%, rgba(247, 241, 230, 0.96) 56%, rgba(232, 212, 181, 0.42) 100%), linear-gradient(90deg, rgba(29, 47, 69, 0.08), transparent 38%, rgba(184, 137, 69, 0.16))",
      },
    },
  },
  plugins: [],
};
