/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.html",
    "./views/partials/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        w: '#FFFCF9', //-- white
        f: '#F0EDEA', //-- off-white
        d: '#1A1B23', //-- black
        t: '#49433D', //-- text
        b: '#37DF10', //-- green
        o: '#BCDF07', //-- orange
      },
      padding: {
        x: '5vw',
        y: '3.5rem',
      },
    },
  },
  plugins: [],
}
