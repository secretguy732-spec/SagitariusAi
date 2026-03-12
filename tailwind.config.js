/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: {
          primary: '#0a0a0f',
          secondary: '#111118',
          tertiary: '#1a1a24',
          card: '#16161f',
          hover: '#1e1e2a',
        },
        accent: {
          primary: '#6c63ff',
          secondary: '#a78bfa',
          glow: 'rgba(108,99,255,0.3)',
          subtle: 'rgba(108,99,255,0.1)',
        },
        text: {
          primary: '#e8e8f0',
          secondary: '#9898b0',
          muted: '#5a5a70',
        },
        border: {
          default: 'rgba(255,255,255,0.07)',
          strong: 'rgba(255,255,255,0.12)',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in-left': 'slideInLeft 0.25s ease-out',
        'typing': 'typing 1s steps(3) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideInLeft: { from: { opacity: 0, transform: 'translateX(-10px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        typing: { '0%, 100%': { opacity: 1 }, '50%': { opacity: 0.3 } },
        glow: { from: { boxShadow: '0 0 10px rgba(108,99,255,0.3)' }, to: { boxShadow: '0 0 20px rgba(108,99,255,0.6)' } },
      }
    },
  },
  plugins: [],
}
