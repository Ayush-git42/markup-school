/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slateBg: '#1E232A',
        slateCard: '#262D37',
        slateBorder: '#343D4B',
        arcadeOrange: '#FF6B2B',
        arcadeTeal: '#14B8A6',
        arcadeRed: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        arcade: '0 10px 30px -10px rgba(0, 0, 0, 0.6)',
        orangeGlow: '0 0 24px rgba(255, 107, 43, 0.28)',
        tealGlow: '0 0 24px rgba(20, 184, 166, 0.28)',
      },
    },
  },
  plugins: [],
};
