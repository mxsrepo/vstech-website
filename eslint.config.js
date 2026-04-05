import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default [
  { languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } } },
  { plugins: { "react-refresh": reactRefresh } },
  { rules: { ...react.configs.recommended.rules, ...reactHooks.configs.recommended.rules, "react-refresh/only-export-components": "warn" } },
];
