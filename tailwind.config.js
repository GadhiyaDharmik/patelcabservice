// Builds css/tailwind.css (replaces the Tailwind Play CDN, which is not meant for production).
// After adding new Tailwind classes to any page, rebuild with:
//   npx tailwindcss@3.4.17 -i tailwind.input.css -o css/tailwind.css --minify
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: { brand: '#fdc501', 'brand-dark': '#e6b100', dark: '#212529', 'dark-2': '#1a1c1e' },
      fontFamily: { poppins: ['Poppins', 'sans-serif'] }
    }
  }
};
