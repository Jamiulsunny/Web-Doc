/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          bg: '#070B18',
          secondary: '#10182B',
          card: '#131F35',
          border: '#26344D',
          blue: '#38BDF8',
          cyan: '#00E5FF',
          purple: '#8B5CF6',
          violet: '#A855F7',
          green: '#22C55E',
          orange: '#F59E0B',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Rajdhani"', 'sans-serif'],
        sans: ['Inter', 'Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
