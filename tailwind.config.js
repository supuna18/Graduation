/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['"Plus Jakarta Sans"', 'sans-serif'],
        'display': ['"Playfair Display"', 'serif'],
        'handwritten': ['"Caveat"', 'cursive'],
        'mono': ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        midnight: {
          950: '#090D16',
          900: '#1E1B4B',
        },
        champagne: {
          500: '#FBBF24',
          600: '#F59E0B',
        },
        rose: {
          400: '#FB7185',
          500: '#F472B6',
        },
      },
    },
  },
  plugins: [],
}
