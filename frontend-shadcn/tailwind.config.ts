// frontend-shadcn/tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/app/**/*.{ts,tsx}",
        "./src/components/**/*.{ts,tsx}",
        "./src/lib/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-inter-tight)", "sans-serif"],
            },
            letterSpacing: {
                DEFAULT: '0.025em',
            },
        },
    },
    plugins: [],
};

export default config;
