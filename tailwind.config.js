/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep charcoal-navy — authoritative, not bright
        navy: {
          50:  '#F0EDE8',
          100: '#E2DDD5',
          200: '#C5BAB0',
          600: '#2A3E56',
          700: '#1E2E42',
          800: '#172538',  // main brand — was electric blue, now deep charcoal-navy
          900: '#0F1A28',
          950: '#090F18',  // darkest — hero, process bg
        },
        // Antique gold — muted, warm, not orange
        gold: {
          300: '#D4B896',
          400: '#C4A47A',
          500: '#AE8D60',
          600: '#9A7848',  // main CTA — antique gold, not amber
          700: '#7A5F38',
        },
        // Warm neutrals for backgrounds/text
        warm: {
          50:  '#FAF8F5',
          100: '#F3F0EB',
          200: '#E8E3DB',
          300: '#D6CFCA',
        },
      },
      fontFamily: {
        // Noto Serif Hebrew — refined, traditional, prestigious for headings
        serif: ['"Noto Serif Hebrew"', 'Georgia', 'serif'],
        // Assistant — clean, modern, highly legible for body
        sans:  ['Assistant', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1200px',
      },
    },
  },
  plugins: [],
};
