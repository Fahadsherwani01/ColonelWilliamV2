import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Deep evergreen / forest tones — Adirondack-inspired
        primary: {
          DEFAULT: '#0f3024',
          dark: '#081d16',
          light: '#1c4a3a',
        },
        // Warm brass — refined hotel accent
        accent: {
          DEFAULT: '#b8924a',
          dark: '#8a6b30',
          light: '#d6b478',
        },
        cream: '#f7f1e6',
        sand: '#ede4d3',
        ink: '#1a1a1a',
        muted: '#5b6776',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 24px rgba(15,48,36,0.08)',
        card: '0 12px 36px rgba(15,48,36,0.12)',
        deep: '0 24px 60px rgba(15,48,36,0.22)',
        glow: '0 0 0 4px rgba(184,146,74,0.15)',
      },
      maxWidth: {
        container: '1240px',
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      animation: {
        'fade-in': 'fadeIn .9s ease-out both',
        'fade-up': 'fadeUp 1s ease-out both',
        'slow-zoom': 'slowZoom 14s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
      backgroundImage: {
        'noise':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;
