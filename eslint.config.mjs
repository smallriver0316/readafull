// ESLint flat config (ESLint 10). Covers the TypeScript sources in infrastructure/.
// When mobile/ (React Native) is added, extend this file with its own block
// (e.g. @react-native/eslint-config) rather than creating a second config.
import eslint from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores([
    '**/node_modules/**',
    '**/cdk.out/**',
    '**/coverage/**',
    '**/*.d.ts',
    // Plain JS is limited to tool configs (e.g. jest.config.js); TypeScript is the linted language.
    '**/*.js',
  ]),
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    rules: {
      // Allow intentionally unused values when prefixed with an underscore, and
      // allow omitting keys via rest destructuring (const { a, ...rest } = obj).
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
    },
  },
  {
    // Test helpers wrap loosely typed mock-client APIs; `any` is pragmatic there.
    files: ['**/test/**/*.ts'],
    rules: { '@typescript-eslint/no-explicit-any': 'off' },
  }
);
