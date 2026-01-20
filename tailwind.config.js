/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6', // Standard blue
          600: '#2563eb',
          700: '#1d4ed8',
        },
        background: '#ffffff',
        surface: '#f9fafb',
        // Dark Mode Colors
        appDark: {
          bg: '#0f1115',      // Deep charcoal
          surface: '#181b21', // Slightly lighter
          border: '#2a2f3a',  // Low contrast border
          text: {
            primary: '#e5e7eb', // Off-white
            secondary: '#9ca3af' // Muted gray
          }
        },
        text: {
          primary: '#111827',
          secondary: '#4b5563',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
