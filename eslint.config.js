import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import react from "eslint-plugin-react";
import hooks from "eslint-plugin-react-hooks";
import globals from "globals";

// The formatting rules.
export default [
  { ignores: ["build", "site/dist", "site/generated", "node_modules", "src/icons/paths.js"] },
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx,mjs}"],
    languageOptions: { ecmaVersion: 2023, sourceType: "module", parserOptions: { ecmaFeatures: { jsx: true } }, globals: globals.browser },
    plugins: { "@stylistic": stylistic, react, "react-hooks": hooks },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
      "no-unused-vars": ["error", { ignoreRestSiblings: true }],
      "react/jsx-key": "error",
      "react/jsx-uses-vars": "error",
      "react/jsx-no-undef": "error",
      "react/jsx-sort-props": "error",
      "@stylistic/arrow-parens": ["error", "as-needed"],
      "@stylistic/comma-dangle": ["error", { arrays: "never", objects: "never", imports: "never", exports: "never", functions: "never" }],
      "@stylistic/indent": ["error", 2, { SwitchCase: 1, ignoredNodes: ["CallExpression"] }],
      "@stylistic/jsx-quotes": ["error", "prefer-double"],
      "@stylistic/no-trailing-spaces": "error",
      "@stylistic/object-curly-spacing": ["error", "always"],
      "@stylistic/quotes": ["error", "double", { avoidEscape: true, allowTemplateLiterals: "always" }],
      "@stylistic/semi": ["error", "always"]
    }
  },
  { files: ["scripts/**", "*.config.js", "tests/**"], languageOptions: { globals: globals.node } }
];
