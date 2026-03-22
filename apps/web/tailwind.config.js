/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: "#020617",
          900: "#061426",
          850: "#0a1e36",
          800: "#0f2744",
          700: "#153456",
          600: "#1c446e",
        },
        lagoon: {
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
        },
        wave: {
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
        },
        beak: {
          400: "#fcd34d",
          500: "#fbbf24",
        },
        pop: {
          400: "#f472b6",
          500: "#ec4899",
        },
        sunny: {
          400: "#facc15",
          500: "#eab308",
        },
        seafoam: "#94b8c9",
        mist: {
          50: "#f4f8fb",
          100: "#e2ebf2",
          200: "#c8d8e4",
          300: "#a8bdd0",
          400: "#8aa3b8",
          500: "#6d8a9f",
        },
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
        bubble: ["Fredoka", "system-ui", "sans-serif"],
        round: ["Nunito", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 80px -20px rgba(14, 165, 233, 0.45)",
        panel: "0 28px 90px -24px rgba(2, 6, 23, 0.65)",
        avatar: "0 8px 24px -6px rgba(8, 47, 73, 0.55)",
        sticker:
          "8px 8px 0 rgba(15, 23, 42, 0.35), 0 24px 48px -12px rgba(2, 6, 23, 0.55)",
        "sticker-hover":
          "12px 12px 0 rgba(15, 23, 42, 0.25), 0 32px 56px -12px rgba(2, 6, 23, 0.5)",
      },
      backgroundImage: {
        mesh:
          "radial-gradient(ellipse 100% 80% at 10% -10%, rgba(14, 165, 233, 0.22), transparent 55%), radial-gradient(ellipse 80% 60% at 95% 5%, rgba(34, 211, 238, 0.14), transparent 50%), radial-gradient(ellipse 70% 50% at 50% 100%, rgba(56, 189, 248, 0.08), transparent 55%)",
        "noise-soft":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
        "cartoon-sky":
          "linear-gradient(165deg, #0c4a6e 0%, #082f49 35%, #0a1628 70%, #020617 100%)",
        shimmer:
          "linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.12) 45%, rgba(255,255,255,0.22) 50%, rgba(255,255,255,0.12) 55%, transparent 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out both",
        "fade-in": "fadeIn 0.45s ease-out both",
        "page-in": "pageIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        "scale-in": "scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both",
        "slide-in-right": "slideInRight 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        "message-in": "messageIn 0.32s ease-out both",
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
        float: "floaty 7s ease-in-out infinite",
        "bounce-in": "bounceIn 0.85s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "bounce-in-sm": "bounceInSm 0.65s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        wiggle: "wiggle 2.5s ease-in-out infinite",
        sway: "sway 6s ease-in-out infinite",
        "spin-slow": "spinSlow 14s linear infinite",
        shimmer: "shimmerMove 3.5s ease-in-out infinite",
        bob: "bob 5s ease-in-out infinite",
        "pop-in": "popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        pageIn: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.94) translateY(10px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(14px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        messageIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.85" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        bounceIn: {
          "0%": { opacity: "0", transform: "scale(0.88) translateY(28px)" },
          "65%": { opacity: "1", transform: "scale(1.03) translateY(-6px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        bounceInSm: {
          "0%": { opacity: "0", transform: "scale(0.92) translateY(16px)" },
          "70%": { opacity: "1", transform: "scale(1.04) translateY(-3px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-4deg) translateX(0)" },
          "50%": { transform: "rotate(4deg) translateX(4px)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        shimmerMove: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        popIn: {
          "0%": { opacity: "0", transform: "scale(0.5)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};
