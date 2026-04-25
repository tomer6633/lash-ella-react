export default {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { oswald: ['Oswald','sans-serif'], inter: ['Inter','sans-serif'] },
      colors: {
        brand: { DEFAULT:'#C9A87C', dark:'#8B6914', light:'#F5EFE6' },
        dark: '#1A1A1A',
      }
    }
  },
  plugins: []
}
