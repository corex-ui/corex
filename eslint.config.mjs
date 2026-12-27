import js from "@eslint/js";
import globals from "globals";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import prettierConfig from "eslint-config-prettier";

export default [
  {
    ignores: ["priv/**", "node_modules/**", "*.cjs.js", "*.min.js"],
  },
  js.configs.recommended,
  {
    files: ["assets/scripts/**/*.{js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      // The spec generator builds a DOM with happy-dom, so it needs the
      // browser globals it assigns onto `globalThis` as well as Node's.
      globals: { ...globals.node, ...globals.browser },
    },
  },
  {
    files: ["assets/**/*.ts", "assets/**/*.js"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: "module",
      },
      globals: globals.browser,
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-undef": "off",
    },
  },
  prettierConfig,
];
