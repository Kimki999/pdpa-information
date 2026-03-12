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
        sans: ['var(--font-noto-th)', 'var(--font-roboto)', 'sans-serif'],
        'noto-th': ['var(--font-noto-th)', 'sans-serif'],
        'roboto': ['var(--font-roboto)', 'sans-serif'],
      },
    },
  },
};

export default config;   