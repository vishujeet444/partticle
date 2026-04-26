/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#06070d',
          900: '#0b0d18',
          800: '#11142a',
        },
        neon: {
          indigo: '#6366f1',
          violet: '#a855f7',
          cyan: '#22d3ee',
          fuchsia: '#e879f9',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.06) inset, 0 0 60px rgba(99,102,241,0.22)',
      },
    },
  },
  plugins: [],
}

