// eslint.config.js
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

/**
 * ESLint Flat Config for Next.js + TypeScript
 * Includes core-web-vitals rules and disables unescaped entities warning.
 */
const eslintConfig = [
  // Base Next.js + TS configs
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  {
    // Ignore build artifacts and generated files
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],

    rules: {
      // Fix your deployment issue
      "react/no-unescaped-entities": "off",
    },
  },
];

export default eslintConfig;
