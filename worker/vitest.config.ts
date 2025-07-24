import { defineConfig } from "vite";
import path from "path";
import { config } from "dotenv";

export default defineConfig({
  resolve: {
    alias: {
      "@blueprint": path.resolve(__dirname, "..", "blueprint"),
      "@blueprint/shared": path.resolve(__dirname, "..", "blueprint", "shared"),
      "@blueprint/worker": path.resolve(__dirname, "..", "blueprint", "worker"),
      "@shared": path.resolve(__dirname, "..", "shared"),
    },
  },
  test: {
    globals: true,
    environment: "node",
    setupFiles: ["./test-setup.ts"],
    include: ["__tests__/**/*.test.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: ["node_modules/", "__tests__/", "*.config.ts", "scripts/"],
    },
  },
});
