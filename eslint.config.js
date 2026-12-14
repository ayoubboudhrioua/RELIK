// ESLint (npm run lint): catches mistakes such as unused imports, undefined
// variables and broken React hook rules. Formatting is left to Prettier
// (npm run format), so the two tools never disagree.
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import prettier from 'eslint-config-prettier'

export default [
  {
    ignores: [
      'dist/',
      'node_modules/',
      'test-results/',
      'playwright-report/',
      'src/components/ReactBits/',
      // Local helpers that are not in Git (see .gitignore).
      '.agents/',
      '.claude/',
      'scripts/',
    ],
  },

  js.configs.recommended,

  // The site (browser code, React components).
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      // Fast refresh in development works best when a file only exports components.
      // The provider files also export their hook (useAuth, useCollection...): allowed.
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true, allowExportNames: ['useAuth', 'useCollection', 'useCrtEffects', 'useToast'] },
      ],
      // Names starting with a capital are components used in JSX (<Tag>, <Heading>),
      // which this rule cannot see without a React plugin. A leading _ marks
      // an argument that must exist but is not used.
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^(_|[A-Z])' }],
    },
  },

  // The API server, tools and test configuration (Node).
  {
    files: ['server/**/*.js', 'tools/**/*.{js,mjs}', '*.config.js'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: globals.node },
    rules: { 'no-unused-vars': ['error', { argsIgnorePattern: '^_' }] },
  },

  // Playwright journeys: Node, plus browser code inside page.evaluate().
  {
    files: ['e2e/**/*.js'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },

  // Tests (Vitest) run in Node with a fake localStorage.
  {
    files: ['**/*.test.js', 'src/test/**/*.js'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },

  // Turns off every rule that is about formatting (Prettier's job).
  prettier,
]
