import path from "path";
import { config } from "dotenv";
import { defineConfig } from "vite";
// import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  // plugins: [tsconfigPaths()],
  resolve: {
    alias: {
      "@blueprint": path.resolve(__dirname, "../blueprint"),
      "@blueprint/shared": path.resolve(__dirname, "../blueprint/shared"),
      "@blueprint/backend": path.resolve(__dirname, "../blueprint/backend"),
      "@shared": path.resolve(__dirname, "../shared"),
      "@backend": path.resolve(__dirname, "./"),
    },
  },
  test: {
    env: {
      ...config({ path: path.resolve(process.cwd(), ".env.development") })
        .parsed,
    },
    globals: true,
    environment: "node",
    reporters: [
      "default",
      ["junit", { outputFile: "./__tests__/result/junit-report.xml" }],
    ],
    setupFiles: [path.resolve(__dirname, "__tests__/setup.ts")],
    // globalSetup: [path.resolve(__dirname, "__tests__/globalSetup.ts")],
    include: [
      "./__tests__/unit/**/*.{test,spec}.{ts,tsx}",
      "./__tests__/integration/**/*.{test,spec}.{ts,tsx}",
    ],
    exclude: ["node_modules", "dist", ".idea", ".git", ".cache"],
  },
});
