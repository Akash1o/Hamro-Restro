/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF4ED',
          100: '#FFE6D5',
          500: '#F45B2A',
          600: '#E85D04',
          700: '#D04E00',
        },
        warm: {
          bg: '#FAF8F5',
          surface: '#FFFFFF',
          border: '#E5E7EB',
        },
        charcoal: {
          900: '#1F2937',
          600: '#4B5563',
          500: '#6B7280',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 16px rgba(31, 41, 55, 0.06)',
        'card-hover': '0 10px 25px rgba(31, 41, 55, 0.10)',
      }
    },
  },
  plugins: [],
}

