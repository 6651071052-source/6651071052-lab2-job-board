/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // Breakpoint tùy biến: <640 mobile · 640–1024 tablet · >1024 desktop
    screens: { tablet: '640px', desktop: '1025px' },
    extend: {
      colors: {
        // Emerald chủ đạo #059669 (600). 700/800 dùng cho chữ/nút để đạt tương phản AA.
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
        },
      },
    },
  },
  plugins: [],
};
