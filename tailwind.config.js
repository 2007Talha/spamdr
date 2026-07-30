/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          500: '#0F172A',
          900: '#020617',
          black: '#0A0A0C',
          card: '#121215',
          border: '#27272A',
        },
        threat: {
          safe: '#10B981',       // Emerald
          suspicious: '#F59E0B', // Amber
          danger: '#EF4444',     // Crimson
          spam: '#8B5CF6',       // Purple
          malware: '#DC2626',    // Dark Red
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
