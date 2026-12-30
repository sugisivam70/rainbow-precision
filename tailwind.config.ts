import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      opacity: {
        6: "0.06",
        8: "0.08",
        12: "0.12",
        18: "0.18",
        92: "0.92",
      },
    },
  },
  plugins: [],
};

export default config;
