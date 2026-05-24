import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050509",
        champagne: "#D4AF6A",
        ivory: "#F6F3F0",
        grey: "#9E9EAE",
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', "serif"],
        inter: ['"Inter"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
