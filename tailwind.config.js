export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b234a",
        midnight: "#102c5f",
        navy: "#12326f",
        graphite: "#27364d",
        steel: "#66748a",
        chalk: "#ffffff",
        pearl: "#fbf8f1",
        cloud: "#eef6ff",
        electric: "#176bff",
        cyan: "#16b8ff",
        gold: "#d99a22",
        mint: "#16a97c",
      },
      boxShadow: {
        premium: "0 28px 80px rgba(18, 50, 111, 0.12)",
        glow: "0 18px 50px rgba(23, 107, 255, 0.16)",
        gold: "0 18px 45px rgba(217, 154, 34, 0.18)",
        soft: "0 16px 42px rgba(39, 54, 77, 0.1)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "Manrope",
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
          "linear-gradient(rgba(23, 107, 255, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(23, 107, 255, 0.07) 1px, transparent 1px)",
        "scan-lines":
          "linear-gradient(120deg, rgba(23, 107, 255, 0.11), transparent 32%, rgba(217, 154, 34, 0.12) 72%, transparent)",
        "light-orbit":
          "linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(244, 249, 255, 0.96) 46%, rgba(251, 248, 241, 0.96) 100%), linear-gradient(90deg, rgba(23, 107, 255, 0.08), transparent 38%, rgba(217, 154, 34, 0.08))",
      },
    },
  },
  plugins: [],
};
