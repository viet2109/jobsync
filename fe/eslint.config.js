import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

/**
 * Bulletproof React import boundaries:
 * - shared layers (lib/components/hooks/utils/types) cannot import features
 * - features cannot deep-import other features' internals
 * - app/layouts should consume feature public APIs only
 */
const sharedNoFeatures = {
  patterns: [
    {
      group: ['@/features/*', '@/features/**'],
      message:
        'Shared layers (lib/components/hooks/utils/types) cannot import from features (Bulletproof React).',
    },
  ],
}

const noDeepFeatureImports = {
  patterns: [
    {
      group: [
        '@/features/*/components/*',
        '@/features/*/components/**',
        '@/features/*/hooks/*',
        '@/features/*/hooks/**',
        '@/features/*/api/*',
        '@/features/*/api/**',
        '@/features/*/guards/*',
        '@/features/*/guards/**',
        '@/features/*/utils/*',
        '@/features/*/utils/**',
        '@/features/*/constants/*',
        '@/features/*/constants/**',
        '@/features/*/schemas/*',
        '@/features/*/schemas/**',
        '@/features/*/store/*',
        '@/features/*/store/**',
        '@/features/*/types/*',
        '@/features/*/types/**',
        '@/features/*/*/components/*',
        '@/features/*/*/components/**',
        '@/features/*/*/hooks/*',
        '@/features/*/*/hooks/**',
        '@/features/*/*/api/*',
        '@/features/*/*/api/**',
        '@/features/*/*/types/*',
        '@/features/*/*/types/**',
        '@/features/*/*/utils/*',
        '@/features/*/*/utils/**',
        '@/features/*/*/schemas/*',
        '@/features/*/*/schemas/**',
        '@/features/*/*/constants/*',
        '@/features/*/*/constants/**',
      ],
      message:
        'Import from the feature public API only (e.g. @/features/auth, @/features/jobs, @/features/candidate/profile).',
    },
  ],
}

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: [
      'src/lib/**/*.{ts,tsx}',
      'src/components/**/*.{ts,tsx}',
      'src/hooks/**/*.{ts,tsx}',
      'src/utils/**/*.{ts,tsx}',
      'src/types/**/*.{ts,tsx}',
      'src/stores/**/*.{ts,tsx}',
    ],
    rules: {
      'no-restricted-imports': ['error', sharedNoFeatures],
    },
  },
  {
    files: ['src/app/**/*.{ts,tsx}', 'src/layouts/**/*.{ts,tsx}', 'src/config/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', noDeepFeatureImports],
    },
  },
  // Cross-feature isolation (each feature cannot import another feature)
  {
    files: ['src/features/auth/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/features/jobs',
                '@/features/jobs/**',
                '@/features/settings',
                '@/features/settings/**',
                '@/features/candidate',
                '@/features/candidate/**',
              ],
              message: 'Feature auth cannot import other features.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/jobs/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/features/auth',
                '@/features/auth/**',
                '@/features/settings',
                '@/features/settings/**',
                '@/features/candidate',
                '@/features/candidate/**',
              ],
              message: 'Feature jobs cannot import other features.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/settings/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/features/auth',
                '@/features/auth/**',
                '@/features/jobs',
                '@/features/jobs/**',
                '@/features/candidate',
                '@/features/candidate/**',
              ],
              message: 'Feature settings cannot import other features.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/candidate/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/features/auth',
                '@/features/auth/**',
                '@/features/jobs',
                '@/features/jobs/**',
                '@/features/settings',
                '@/features/settings/**',
              ],
              message: 'Feature candidate cannot import other features.',
            },
          ],
        },
      ],
    },
  },
])
