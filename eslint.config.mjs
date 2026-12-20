import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';

export default defineConfig(
  { ignores: ['node_modules/', 'playwright-report/', 'test-results/', '.auth/'] },

  js.configs.recommended,
  tseslint.configs.recommended,

  // Type-aware rules: they need TypeScript to understand the code.
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      // A promise that is neither awaited nor returned: usually a forgotten `await`.
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',
    },
  },

  // Playwright rules for tests: forgotten awaits on expect, test.only, waitForTimeout and more.
  {
    files: ['tests/**/*.ts'],
    ...playwright.configs['flat/recommended'],
  },

  // Turns off style rules that Prettier is responsible for. Must be last.
  prettier,
);
