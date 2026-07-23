/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F5EDE1',
        terracota: '#B5461B',
        ink: '#3D2B22',
        mustard: '#D4A017',
        teal: '#2B6E6E',
      },
      fontFamily: {
        kalam: ['"Kalam"', 'cursive'],
        work: ['"Work Sans"', 'system-ui', 'sans-serif'],
      },
      /* Directional shadows — single light source from the top-left, so every
         paper element casts toward the bottom-right. Markedly stronger than the
         previous Material-style soft shadows to read as physical, lifted paper. */
      boxShadow: {
        paper:
          '5px 8px 16px -3px rgba(61, 43, 34, 0.28), 10px 18px 34px -8px rgba(61, 43, 34, 0.24)',
        'paper-lg':
          '9px 14px 26px -5px rgba(61, 43, 34, 0.34), 16px 28px 52px -12px rgba(61, 43, 34, 0.28)',
        soft: '2px 3px 8px -1px rgba(61, 43, 34, 0.16)',
        stamp: '0 0 0 2px rgba(181, 70, 27, 0.35)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        wiggle: 'wiggle 4s ease-in-out infinite',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
