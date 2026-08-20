/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          950: '#050608',
          900: '#090a0f',
          850: '#0e111a',
          800: '#141824',
          700: '#1e2438',
          600: '#2d3752',
          cyan: '#00f0ff',
          'cyan-dark': '#00b8c4',
          pink: '#ff007f',
          purple: '#a855f7',
          neon: '#00ff9d',
          amber: '#ffb800',
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 15px rgba(0, 240, 255, 0.45)',
        'glow-cyan-lg': '0 0 30px rgba(0, 240, 255, 0.6)',
        'glow-pink': '0 0 15px rgba(255, 0, 127, 0.45)',
        'glow-purple': '0 0 15px rgba(168, 85, 247, 0.45)',
        'glow-neon': '0 0 15px rgba(0, 255, 157, 0.45)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', filter: 'drop-shadow(0 0 8px rgba(0, 240, 255, 0.5))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 16px rgba(0, 240, 255, 0.8))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
}
