// tailwind.config.js
export default {
  darkMode: 'class', // enables dark mode toggle
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#60a5fa',
          DEFAULT: '#3b82f6',
          dark: '#1e40af',
        },
        bgLight: '#f9fafb',
        bgDark: '#0f172a',
        cardLight: '#ffffff',
        cardDark: '#1e293b',
      },
      boxShadow: {
        soft: '0 4px 20px rgba(0,0,0,0.05)',
        glow: '0 0 10px rgba(59,130,246,0.4)',
      },
    },
  },
  plugins: [],
};
