/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 100%, 50%)',
        accent: 'hsl(180, 100%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        bg: 'hsl(210, 36%, 96%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220, 100%, 10%, 0.12)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.22,1,0.36,1) infinite',
      }
    },
  },
  plugins: [],
}