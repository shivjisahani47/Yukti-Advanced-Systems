/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        tech: ['Space Grotesk', 'Rajdhani', 'sans-serif'],
      },
      colors: {
        stealth: {
          950: '#070D18',
          900: '#0B1221',
          850: '#0F172A',
          800: '#162032',
          700: '#1E2B42',
        },
        border: {
          metallic: '#2A3950',
          hover: '#3D5273',
        },
        tactical: {
          orange: '#FF4D00',
          amber: '#FF5722',
          glow: 'rgba(255, 77, 0, 0.4)',
        }
      }
    },
  },
  plugins: [],
}
