import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier";

export default defineConfig([
  {
    ignores: [
    "node_modules/",
    "allure-results/",
    "allure-report/",
    "src/config/wdio.conf.js"
    ]
  },
  { 
    files: ["**/*.{js,mjs,cjs}"], 
    plugins: { js }, 
    extends: ["js/recommended"], 
    languageOptions: { 
      globals: {
        ...globals.browser, 
        ...globals.node, 
        ...globals.mocha, 
        browser: 'readonly',  
        $: 'readonly', 
        $$: 'readonly', 
        expect: 'readonly'
      } 
    } 
  },
  eslintConfigPrettier
]);
