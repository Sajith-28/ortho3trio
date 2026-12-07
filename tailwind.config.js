/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        bone: 'var(--bone)',
        paper: 'var(--paper)',
        line: 'var(--line)',
        signal: 'var(--signal)',
        'signal-ink': 'var(--signal-ink)',
        clinical: 'var(--clinical)',
        night: 'var(--night)',
      },
      fontFamily: {
        display: ['Montserrat', 'Noto Sans Tamil', 'Arial', 'sans-serif'],
        sans: ['Montserrat', 'Noto Sans Tamil', 'Arial', 'sans-serif'],
        mono: ['Montserrat', 'Noto Sans Tamil', 'monospace'],
      },
    },
  },
  plugins: [],
};
