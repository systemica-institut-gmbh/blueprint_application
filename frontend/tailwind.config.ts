// frontend/tailwind.config.ts

import type { Config } from "tailwindcss";
import { themeColors } from "./constants/colorCodes";
import { themeFontSizes } from "./constants/fontSizes";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./views/**/*.{js,ts,jsx,tsx,mdx}",
    "../blueprint/frontend/components/**/*.{js,ts,jsx,tsx,mdx}",
    "../blueprint/frontend/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      gridTemplateColumns: {
        "13": "repeat(13, minmax(0, 1fr))", // Add a 13-column grid
      },
      fontSize: { ...themeFontSizes },
      colors: { ...themeColors },
      screens: {
        xs: "280px", // Define your custom 'xs' breakpoint
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
