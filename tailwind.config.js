/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html"
  ],
  theme: {
    extend: {
      colors: {
        w: '#FFFCF9', //-- white
        d: '#191503', //-- black
        t: '#79736D', //-- text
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
