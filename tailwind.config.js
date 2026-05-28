/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Cabinet Grotesk"', '"DM Sans"', 'sans-serif'],
      },
      colors: {
        surface: {
          50:  '#f8f9fc',
          100: '#f0f2f9',
          200: '#e2e6f3',
          300: '#c8cfea',
          400: '#a5b0d6',
          500: '#7e8fc0',
          600: '#5e70a8',
          700: '#4a5890',
          800: '#3d4a78',
          900: '#2e3760',
          950: '#1a2040',
        },
        brand: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        accent: {
          cyan:   '#06b6d4',
          violet: '#8b5cf6',
          amber:  '#f59e0b',
          rose:   '#f43f5e',
          emerald:'#10b981',
        }
      },
      boxShadow: {
        'glass': '0 4px 24px 0 rgba(30,64,175,0.08)',
        'card':  '0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(30,64,175,0.06)',
        'glow':  '0 0 0 3px rgba(59,130,246,0.25)',
      },
      backgroundImage: {
        'mesh': 'radial-gradient(at 40% 20%, #dbeafe 0px, transparent 50%), radial-gradient(at 80% 0%, #ede9fe 0px, transparent 50%), radial-gradient(at 0% 50%, #dbeafe 0px, transparent 50%)',
        'mesh-dark': 'radial-gradient(at 40% 20%, rgba(37,99,235,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(139,92,246,0.1) 0px, transparent 50%)',
      },
      animation: {
        'fade-in':   'fadeIn 0.3s ease-out',
        'slide-up':  'slideUp 0.3s ease-out',
        'slide-in':  'slideIn 0.25s ease-out',
        'pulse-soft':'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideIn:   { from: { opacity: '0', transform: 'translateX(-12px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        pulseSoft: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.6' } },
      }
    },
  },
  plugins: [],
};
