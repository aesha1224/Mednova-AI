/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // 🌑 BASE COLORS (DARK AI THEME)
        background: "#0A1529",   // dark navy blue background
        surface: "#0F1B35",      // slightly lighter background
        card: "#1A2847",         // medium dark blue cards

        // 🎨 BRAND COLORS (VIBRANT GRADIENT)
        primary: "#5B3EFF",      // bright purple
        primaryHover: "#4F32E8",

        accent: "#00D4FF",       // bright cyan
        accentSoft: "#0EA5E9",

        highlight: "#7B5FFF",    // purple secondary

        // 📝 TEXT SYSTEM
        textMain: "#FFFFFF",     // white (main text)
        textSecondary: "#A0A9C0", // light gray text
        textMuted: "#7A8494",     // low priority text

        // 🧱 UI ELEMENTS
        border: "#2A3D5A",
        input: "#0B1220",

        // 🚦 STATUS COLORS
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444"
      },

      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Source Sans 3", "sans-serif"]
      },

      boxShadow: {
        glow: "0 0 25px rgba(0, 212, 255, 0.4)",  // bright cyan glow
        soft: "0 10px 30px rgba(0, 0, 0, 0.3)"
      },

      backgroundImage: {
        // 🌌 AI BACKGROUND GRADIENT
        "ai-gradient":
          "radial-gradient(circle at 30% 20%, rgba(91,62,255,0.25), transparent), radial-gradient(circle at 70% 60%, rgba(0,212,255,0.15), transparent)",

        // GRID EFFECT
        "grid-pattern":
          "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)"
      },

      backgroundSize: {
        grid: "40px 40px"
      }
    }
  },
  plugins: []
};