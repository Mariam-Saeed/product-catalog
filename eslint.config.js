import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

const javascriptFiles = '**/*.{js,jsx}'
const typescriptFiles = '**/*.{ts,tsx}'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: [javascriptFiles],
    extends: [js.configs.recommended],
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    files: [typescriptFiles],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
  {
    files: [javascriptFiles, typescriptFiles],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    languageOptions: {
      globals: globals.browser,
    },
  },
])
