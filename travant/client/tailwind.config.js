/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        green: {
          primary: '#33B668',
          dark:    '#12452B',
          light:   '#E8F7EF',
          medium:  '#2A9B58',
        },
        navy: {
          DEFAULT: '#0F2D4A',
          light:   '#1A3F63',
          dark:    '#091E33',
        },
        yellow: {
          safety: '#FFD600',
          light:  '#FFF9E0',
        },
        gray: {
          bg:     '#F5F6FA',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'slide-in-right': 'slideInRight 0.4s ease',
        'slide-in-left':  'slideInLeft 0.4s ease',
        'fade-in':        'fadeIn 0.5s ease',
        'truck-move':     'truckMove 3s ease-in-out forwards',
        'shine':          'shine 2s linear infinite',
      },
      keyframes: {
        slideInRight: { from: { transform: 'translateX(100%)', opacity: 0 }, to: { transform: 'translateX(0)', opacity: 1 } },
        slideInLeft:  { from: { transform: 'translateX(-100%)', opacity: 0 }, to: { transform: 'translateX(0)', opacity: 1 } },
        fadeIn:       { from: { opacity: 0 }, to: { opacity: 1 } },
        truckMove:    { '0%': { left: '-20%', opacity: 0 }, '10%': { opacity: 1 }, '100%': { left: '110%', opacity: 1 } },
        shine:        { '0%': { backgroundPosition: '-200% center' }, '100%': { backgroundPosition: '200% center' } },
      }
    },
  },
  plugins: [],
};
