import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        coal: {
          DEFAULT: '#121212',
          950: '#0A0A0A',
          900: '#161616',
          800: '#1C1C1C',
          700: '#242424',
        },
        fire: {
          DEFAULT: '#FF5A1F',
          dark: '#E8420C',
          deep: '#C2350A',
          light: '#FF7A47',
        },
        ember: {
          DEFAULT: '#FFC83D',
          dark: '#E8A91F',
        },
        smoke: '#8A8A8A',
        bone: '#FAFAFA',
      },
      fontFamily: {
        poster: ['Anton', 'Impact', 'sans-serif'],
        cond: ['Oswald', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        fire: '0 0 36px rgba(255, 90, 31, 0.5)',
        'fire-sm': '0 0 18px rgba(255, 90, 31, 0.45)',
        ember: '0 0 24px rgba(255, 200, 61, 0.5)',
        hard: '6px 6px 0 0 #FF5A1F',
      },
      keyframes: {
        'pulse-fire': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255,90,31,0.6)' },
          '50%': { boxShadow: '0 0 24px 8px rgba(255,90,31,0)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '45%': { opacity: '0.85' },
          '55%': { opacity: '0.95' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        ember: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0' },
          '20%': { opacity: '1' },
          '100%': { transform: 'translateY(-120px) scale(0.3)', opacity: '0' },
        },
      },
      animation: {
        'pulse-fire': 'pulse-fire 2s ease-in-out infinite',
        flicker: 'flicker 3.5s ease-in-out infinite',
        marquee: 'marquee 22s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
