import type { Config } from "tailwindcss";

/**
 * Saathi V2 design tokens — refined for premium feel.
 *
 * Changes from V1:
 *   • Cream slightly warmer; introduced cream-mist for subtle gradients
 *   • Sage palette adds glow + tint stops for layered surfaces
 *   • Ink ramp softer (ink-warm replaces blunt deep-navy in body copy)
 *   • Shadow ramp deepened: shadows now actually register on real displays,
 *     while staying sage-tinted (never pure black)
 *   • Type scale: display lifted to 36/40 with tighter tracking;
 *     body line-height generous (1.65) for premium reading rhythm
 *   • Spacing scale extends to 96/128 for editorial whitespace
 *   • Border radius extends to 32 for hero cards; pill (9999) for chips/tabs
 *   • New: backdrop blur tokens, subtle inner-stroke shadow for cards
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Surface family — warmer, more layered
        cream: "#FAF6EE",
        "cream-warm": "#F6EFE1",
        "cream-mist": "#F2EAD9",
        "warm-white": "#FDFAF3",
        "warm-white-elevated": "#FFFCF6",
        putty: "#EDE5D5",
        "putty-deep": "#DDD2BD",
        "putty-line": "#E8DFCC",
        stone: "#8E8678",
        "stone-soft": "#B8B0A0",
        "stone-quiet": "#A89F8E",

        // Ink — softer for body, full strength for headlines
        ink: "#1A1F2C",
        "ink-warm": "#2C2A26",
        "ink-soft": "#3D3A33",
        "ink-light": "#5C574E",

        // Sage (action) — refined with glow stop
        sage: "#7A8A6C",
        "sage-deep": "#5F7253",
        "sage-shadow": "#4A5A40",
        "sage-soft": "#C4D2B6",
        "sage-tint": "#D8E2CC",
        "sage-pale": "#E8EFE0",
        "sage-mist": "#F1F5EA",
        "sage-glow": "rgba(122, 138, 108, 0.12)",

        // Joy — Memories only
        "dusty-rose": "#C4988A",
        "rose-deep": "#A87A6A",
        "rose-soft": "#E8D5CE",
        "rose-pale": "#F4E9E4",
        "rose-mist": "#F9F1ED",

        // Warning / accent
        "warm-gold": "#B8956F",
        "warm-gold-soft": "#E8D9C2",
        "soft-amber": "#C8956A",

        // Critical (medical only)
        "care-red": "#B85450",
        "care-red-soft": "#F0DDD9",

        // Status
        "calm-green": "#6B8576",
        "link-sage": "#5F7253",

        // Compatibility (legacy aliases used by some screens)
        "deep-navy": "#1A1F2C",
        "deep-navy-soft": "#3D3A33",
        "deep-navy-light": "#5C574E",
      },
      fontFamily: {
        serif: ['"Source Serif 4"', "Lora", "Georgia", "serif"],
        sans: [
          "Inter",
          "-apple-system",
          "SF Pro Text",
          "system-ui",
          "sans-serif",
        ],
      },
      fontSize: {
        // Editorial display — bigger, tighter
        "display-xl": ["44px", { lineHeight: "48px", letterSpacing: "-0.02em", fontWeight: "500" }],
        display: ["36px", { lineHeight: "42px", letterSpacing: "-0.018em", fontWeight: "500" }],
        headline: ["26px", { lineHeight: "34px", letterSpacing: "-0.012em", fontWeight: "500" }],
        title: ["20px", { lineHeight: "28px", letterSpacing: "-0.005em", fontWeight: "600" }],
        "body-lg": ["17px", { lineHeight: "28px", fontWeight: "400" }],
        body: ["15px", { lineHeight: "24px", fontWeight: "400" }],
        "body-serif": ["17px", { lineHeight: "30px", fontWeight: "400" }],
        label: ["12px", { lineHeight: "16px", letterSpacing: "0.04em", fontWeight: "500" }],
        eyebrow: ["11px", { lineHeight: "14px", letterSpacing: "0.12em", fontWeight: "600" }],
        caption: ["13px", { lineHeight: "20px", fontWeight: "400" }],
        "section-label": ["11px", { lineHeight: "14px", letterSpacing: "0.14em", fontWeight: "600" }],
        "tab-label": ["10px", { lineHeight: "14px", letterSpacing: "0.04em", fontWeight: "500" }],
        button: ["16px", { lineHeight: "22px", letterSpacing: "-0.005em", fontWeight: "600" }],
      },
      borderRadius: {
        xs: "8px",
        sm: "12px",
        DEFAULT: "16px",
        md: "18px",
        lg: "22px",
        xl: "26px",
        "2xl": "32px",
        "3xl": "40px",
      },
      spacing: {
        "0.5": "2px", "1": "4px", "2": "8px", "3": "12px",
        "4": "16px", "5": "20px", "6": "24px", "7": "28px",
        "8": "32px", "9": "40px", "10": "48px", "11": "56px",
        "12": "64px", "14": "80px", "16": "96px", "20": "128px",
      },
      boxShadow: {
        // V2: deeper, more layered, still sage-tinted (never pure black)
        xs: "0 1px 2px rgba(122, 138, 108, 0.06), 0 1px 1px rgba(26, 31, 44, 0.03)",
        sm: "0 2px 4px rgba(122, 138, 108, 0.06), 0 4px 8px rgba(26, 31, 44, 0.04)",
        md: "0 4px 8px rgba(122, 138, 108, 0.08), 0 12px 24px rgba(26, 31, 44, 0.06)",
        lg: "0 8px 16px rgba(122, 138, 108, 0.10), 0 20px 40px rgba(26, 31, 44, 0.08)",
        xl: "0 12px 24px rgba(122, 138, 108, 0.12), 0 32px 64px rgba(26, 31, 44, 0.10)",
        // Inner stroke effect — premium card definition without a real border
        ring: "inset 0 0 0 1px rgba(221, 210, 189, 0.6)",
        "ring-soft": "inset 0 0 0 1px rgba(221, 210, 189, 0.35)",
        // Hero card — paper-lift feel
        hero: "0 2px 4px rgba(95, 114, 83, 0.08), 0 16px 40px rgba(95, 114, 83, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.5)",
        // FAB
        fab: "0 4px 12px rgba(122, 138, 108, 0.20), 0 12px 32px rgba(95, 114, 83, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.15)",
        // Floating tab bar
        "tab-float": "0 -2px 8px rgba(26, 31, 44, 0.04), 0 -8px 24px rgba(26, 31, 44, 0.06)",
      },
      backdropBlur: {
        xs: "4px",
        sm: "8px",
        DEFAULT: "12px",
        md: "16px",
        lg: "24px",
      },
      transitionDuration: {
        instant: "0ms",
        quick: "120ms",
        standard: "240ms",
        soft: "400ms",
        slow: "720ms",
      },
      transitionTimingFunction: {
        "ease-out-soft": "cubic-bezier(0.16, 1, 0.3, 1)",
        "ease-in-out-soft": "cubic-bezier(0.65, 0, 0.35, 1)",
        soft: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      backgroundImage: {
        // Subtle warm gradient — page never feels flat
        "page-warm": "linear-gradient(180deg, #FAF6EE 0%, #F6EFE1 100%)",
        "page-warm-deep": "linear-gradient(180deg, #F6EFE1 0%, #F2EAD9 100%)",
        // Hero card backdrop
        "hero-sage": "linear-gradient(135deg, #D8E2CC 0%, #C4D2B6 60%, #B8C9AA 100%)",
        "hero-sage-soft": "linear-gradient(160deg, rgba(196, 210, 182, 0.7) 0%, rgba(216, 226, 204, 0.55) 100%)",
        // Joy zone — rose
        "page-rose": "linear-gradient(180deg, #F6EFE1 0%, #F4E9E4 100%)",
        "card-rose": "linear-gradient(160deg, #E8D5CE 0%, #DCC4BA 100%)",
        // Sage button — subtle depth
        "btn-sage": "linear-gradient(180deg, #82917A 0%, #7A8A6C 50%, #6E8060 100%)",
        "btn-sage-press": "linear-gradient(180deg, #6E8060 0%, #5F7253 100%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
