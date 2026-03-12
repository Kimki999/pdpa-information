import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1152d4",
        "background-light": "#f6f6f8",
        "background-dark": "#101622",
      },
      fontFamily: {
        'noto-th': ['var(--font-noto-th)'],
        'roboto': ['var(--font-roboto)'],
      },
    },
  },
};

export default config;   