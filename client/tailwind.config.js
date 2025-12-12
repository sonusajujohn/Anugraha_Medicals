/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1E88E5',
          navy: '#1F3B5B',
          teal: '#10B981',
          sky: '#EAF5FF',
          pink: '#BE185D',
        },
      },
      boxShadow: {
        soft: '0 6px 20px rgba(30, 136, 229, 0.12)',
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at 30% 10%, #EAF5FF 0, #f8fbff 40%, #ffffff 100%)',
      },
    },
  },
  plugins: [],
}

