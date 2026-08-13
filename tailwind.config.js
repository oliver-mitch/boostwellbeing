/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // BoostWellbeing v2.0 palette (rebrand Stage 1 — replaces the retired
        // brand.blue/teal/dark tokens). Named by role, not by hue:
        //   ocean — primary brand colour, headings, body text, dark backgrounds, CTAs
        //   cream — page backgrounds
        //   sky   — links, highlights, decorative accents (never body text on cream)
        //   moss  — CTA hover accent, success/positive states
        ocean: {
          DEFAULT: '#09436E',
          light: '#1F5D8C',
          dark: '#062F4E',
        },
        cream: {
          DEFAULT: '#FFFFF4',
        },
        sky: {
          DEFAULT: '#4EB9DC',
          dark: '#2E9BC0',
        },
        moss: {
          DEFAULT: '#14DDC0',
          dark: '#0FB69D',
        },
        // Secondary body text permitted on cream backgrounds (never sky/moss).
        ink: '#2B3A4A',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        poppins: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-in-out',
        'slide-in': 'slideIn 0.6s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
