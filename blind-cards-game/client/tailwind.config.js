/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Pixelify Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        // Los colores base salen de la paleta elegida en Ajustes
        slate: { 100: '#f4f1ff', 300: '#dbe0ea', 400: '#b4bccb', 700: 'rgb(var(--ctl) / <alpha-value>)', 800: 'rgb(var(--panel) / <alpha-value>)', 900: 'rgb(var(--bg) / <alpha-value>)' },
        emerald: { 400: '#ffd166', 500: 'rgb(var(--acc) / <alpha-value>)', 600: 'rgb(var(--acc) / <alpha-value>)' },
        felt: '#0b4d3a',
        feltDark: '#083828',
      },
    },
  },
  plugins: [],
};
