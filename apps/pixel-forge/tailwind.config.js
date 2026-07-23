/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand accent — pixel green, constant across all stages
        brand: {
          50: '#e8fff4',
          100: '#c2ffe0',
          200: '#8effc4',
          300: '#5eff8b',
          400: '#3df06a',
          500: '#22d84e',
          600: '#16a83d',
          700: '#128031',
          800: '#0f5a28',
          900: '#0a3d1c',
        },
        // Stage palettes
        concept: {
          bg: '#1a1612',
          surface: '#241e18',
          warm: '#d4b896',
          warm2: '#c49a6a',
          paper: '#e8dcc8',
          ink: '#3a2e22',
        },
        model: {
          bg: '#0c1118',
          surface: '#121a26',
          grid: '#1a2a3a',
          cool: '#4a7a9a',
          cool2: '#6aa0c4',
          wire: '#5a9abf',
        },
        anim: {
          bg: '#141019',
          surface: '#1e1828',
          vibrant: '#ff7a3d',
          vibrant2: '#ffb84d',
          accent: '#ff4d8d',
        },
        code: {
          bg: '#0a0e14',
          surface: '#0f1419',
          panel: '#11161e',
          line: '#1a2030',
          keyword: '#ff7a8a',
          string: '#a5d6a7',
          comment: '#5a6a7a',
          func: '#82b1ff',
          number: '#ffcc66',
        },
        sound: {
          bg: '#160e0a',
          surface: '#1e1410',
          warm: '#c47a4a',
          warm2: '#a05a3a',
          deep: '#5a2e1e',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
        hand: ['"Caveat"', '"Kalam"', 'cursive'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'draw-stroke': {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.15' },
          '50%': { opacity: '0.35' },
        },
        'float-note': {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-6px) rotate(1deg)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'float-char': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.06)' },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
        'float-note': 'float-note 5s ease-in-out infinite',
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'float-char': 'float-char 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
