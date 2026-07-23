/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        wood: {
          50: '#f7f1ea',
          100: '#ece1d2',
          200: '#dcc6ac',
          300: '#c9a87f',
          400: '#b58a5c',
          500: '#9a6e42',
          600: '#7d5733',
          700: '#5e4126',
          800: '#3f2c1a',
          900: '#241710',
        },
        bone: '#f4efe7',
        ink: '#161210',
      },
      transitionTimingFunction: {
        atelier: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        sway: {
          '0%,100%': { transform: 'rotate(-0.6deg)' },
          '50%': { transform: 'rotate(0.6deg)' },
        },
        grain: {
          '0%,100%': { transform: 'translate(0,0)' },
          '25%': { transform: 'translate(-2%,1%)' },
          '50%': { transform: 'translate(1%,-2%)' },
          '75%': { transform: 'translate(2%,2%)' },
        },
      },
      animation: {
        sway: 'sway 6s ease-in-out infinite',
        grain: 'grain 8s steps(4) infinite',
      },
    },
  },
  plugins: [],
};
