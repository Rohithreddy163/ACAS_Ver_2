/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  future: {
    // hover styles only on devices that can actually hover (no sticky hover on touch)
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        paper: '#0A0D0C', // page background — deep charcoal-slate
        card: '#111715', // elevated matte surface
        line: '#1F2925', // 1px hairlines
        ink: '#F2F5F3', // display text
        muted: '#8E9B95', // body text (≈6.9:1 on paper)
        brand: {
          500: '#10B981',
          600: '#059669',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        site: '76rem',
      },
    },
  },
  plugins: [],
};
