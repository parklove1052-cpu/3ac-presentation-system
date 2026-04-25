/** @type {import('tailwindcss').Config} */
// 3AC Presentation System — Color Tokens
// Premium B2B automotive proposal palette
// Dark-first design with cyan "air" accent + lime "ESG" accent

module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Background gradient endpoints — deep automotive premium
        "bg-deep": "#04070D",       // Space black (slide background base)
        "bg-elev": "#0B1426",       // Elevated surfaces (cards, panels)
        "bg-glass": "#0E1A30",      // Glass morphism layer

        // Primary accent — "air / filter / clean"
        "air-cyan": "#00D4FF",      // Hero numbers, draw-on lines
        "air-cyan-dim": "#0891B2",  // Secondary cyan usage

        // Secondary accent — "ESG / energy / lime"
        "lime-energy": "#B5FF3A",   // Carbon neutral / energy stats
        "lime-dim": "#84CC16",

        // Critical / alert pop — for "danger" stats (CO₂ death toll, etc.)
        "alert-coral": "#FF6B6B",
        "alert-coral-dim": "#DC2626",

        // Trust / neutral
        "trust-steel": "#A0AEC0",   // Body text on dark
        "trust-mid": "#5C677D",     // Secondary text
        "trust-line": "#1E2A3F",    // Hairlines, dividers

        // Pure
        "pure-white": "#F4F4F8",    // Headlines on dark
        "pure-black": "#000000",
      },
      fontFamily: {
        // Korean-optimized headline font (modern sans, geometric)
        display: ['"Pretendard Variable"', "Pretendard", "system-ui", "sans-serif"],
        // Body
        body: ["Pretendard", "Inter", "system-ui", "sans-serif"],
        // Stat callouts — engineer/precision feel
        mono: ['"JetBrains Mono"', '"IBM Plex Mono"', "monospace"],
      },
      fontSize: {
        // Hero stat (animated count-up)
        "stat-hero": ["clamp(80px, 12vw, 180px)", { lineHeight: "0.95", letterSpacing: "-0.04em", fontWeight: "900" }],
        // Slide title
        "slide-title": ["clamp(40px, 5vw, 64px)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "800" }],
        // Section eyebrow
        "eyebrow": ["14px", { letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: "600" }],
      },
      animation: {
        "shimmer": "shimmer 3s linear infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "draw-line": "drawLine 1.5s cubic-bezier(0.65, 0, 0.35, 1) forwards",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        drawLine: {
          from: { strokeDashoffset: "100%" },
          to: { strokeDashoffset: "0%" },
        },
      },
      backdropBlur: {
        glass: "20px",
      },
    },
  },
  plugins: [],
};
