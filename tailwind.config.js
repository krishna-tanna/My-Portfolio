/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mocha: {
          DEFAULT: '#4A3028',
          deep: '#4A3028',
          hover: '#3D2620',
        },
        espresso: '#30211D',
        taupe: '#A58B78',
        beige: '#E9DCCB',
        cream: '#F7F1E9',
        muted: '#80695B',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        editorial: '0 18px 45px -20px rgba(48, 33, 29, 0.22)',
        card: '0 12px 32px -12px rgba(48, 33, 29, 0.16)',
        coverflow: '0 24px 48px -16px rgba(48, 33, 29, 0.30)',
      },
    },
  },
  plugins: [],
};
