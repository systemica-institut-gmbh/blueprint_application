import type { Config } from "tailwindcss";
import { themeFontSizes } from "../frontend/constants/fontSizes";
import { themeColors } from "../frontend/constants/colorCodes";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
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
      fontSize: { ...themeFontSizes },
      colors: { ...themeColors },
      screens: {
        xs: "280px", // Define your custom 'xs' breakpoint
      },
    },
  },
  plugins: [],
};
export default config;
