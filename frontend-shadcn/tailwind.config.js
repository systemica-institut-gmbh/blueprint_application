/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../blueprint/frontend-shadcn/src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-hover": "var(--primary-hover)",
      },
      screens: {
        xs: "280px",
      },
    },
  },
  plugins: [],
};
