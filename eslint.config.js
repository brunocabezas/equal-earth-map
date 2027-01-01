import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    ignores: [
      "node_modules/",
      "dist/",
      "vendor/",
      ".tmp/",
      ".impeccable/",
      "es/",
      "fr/",
      "pt/",
      "ar/",
      "zh/",
      "ru/",
      "country/",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      eqeqeq: ["error", "always", { null: "ignore" }],
      "prefer-const": "error",
      "no-var": "error",
    },
  },
  {
    // tsc emits these as classic scripts that share one global scope, so a
    // function declared in i18n.ts is used from app.ts.
    files: ["src/**/*.ts"],
    languageOptions: { sourceType: "script" },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
);
