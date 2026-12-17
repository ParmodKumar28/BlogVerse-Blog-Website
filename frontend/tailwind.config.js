/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#fbfaf7",
        ink: "#17181c",
        muted: "#5f6169",
        line: "#d9d8d2",
        accent: "#2438c9",
        mark: "#ffd84d",
        danger: "#b3261e",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        serif: ["Newsreader", "Georgia", "serif"],
        sans: ['"Instrument Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
