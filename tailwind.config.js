module.exports = {
  content: ["./app/**/*.js", "./components/**/*.js"],
  theme: { extend: {
    colors: { desk: "#2436c9", ink: "#0e1440", paper: "#eef1ff", tang: "#ff7a30", butter: "#ffd84d" },
    fontFamily: { sans: ["var(--sans)", "sans-serif"], mono: ["var(--mono)", "monospace"] },
  } },
};
