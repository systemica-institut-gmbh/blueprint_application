import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    files: ["**/*.{js,mjs,cjs,ts}"],
    languageOptions: {
      globals: {
        ...globals.browser, // Add browser globals
        ...globals.node, // Add Node.js globals if needed
      },
    },
    parser: tseslint.parser,
    parserOptions: {
      ecmaVersion: "latest", // Use the latest ECMAScript version
      sourceType: "module", // Use ES modules
    },
    rules: {
      semi: ["error", "always"], // Enforce semicolons at the end of statements
    },
  },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
];
