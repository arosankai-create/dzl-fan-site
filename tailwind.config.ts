import type { Config } from 'tailwindcss';

// Step 1 デザイン方針書「Tailwind 反映メモ」に従う
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: { md: '720px', lg: '1080px' },
    borderRadius: {
      none: '0',
      DEFAULT: '4px',
      pill: '999px',
    },
    boxShadow: { none: 'none' },
    extend: {
      colors: {
        page: '#F6F5F1',
        surface: '#FFFFFF',
        night: { DEFAULT: '#16213E', soft: '#E8EBF3', deep: '#0B1226' },
        ink: '#1B1F2A',
        muted: '#56606F',
        line: '#DEDCD4',
        accent: { DEFAULT: '#F2A516', dark: '#C98000' },
        success: '#2E7D5B',
        warn: '#9A6A00',
        danger: '#B42318',
        cat: {
          video: '#2F6FDE',
          wiki: '#2E7D5B',
          event: '#7A4FD0',
          quiz: '#C2410C',
          data: '#0E7490',
        },
      },
      fontFamily: {
        heading: ['"Zen Kaku Gothic New"', '"Noto Sans JP"', 'sans-serif'],
        sans: ['"Noto Sans JP"', 'sans-serif'],
        num: ['Inter', '"Noto Sans JP"', 'sans-serif'],
      },
      fontSize: {
        tag: '0.72rem',
        note: '0.8rem',
        body: '0.95rem',
      },
      maxWidth: { container: '1080px' },
    },
  },
  plugins: [],
} satisfies Config;
