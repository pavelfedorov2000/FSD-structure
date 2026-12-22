import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import boundaries from 'eslint-plugin-boundaries';
import reactHooks from 'eslint-plugin-react-hooks';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Слои сверху вниз: слой импортирует только то, что стоит в списке ниже него. */
const LAYERS = ['app', 'pages', 'widgets', 'features', 'entities', 'shared'];

const SLICED_LAYERS = LAYERS.filter((layer) => !['app', 'shared'].includes(layer));

const layerPolicies = LAYERS.slice(0, -1).map((layer, index) => ({
  from: { element: { type: layer } },
  allow: {
    // Снаружи виден только публичный API — index.ts слайса или сегмента shared
    to: LAYERS.slice(index + 1).map((type) => ({
      element: { type, fileInternalPath: 'index.ts' },
    })),
  },
}));

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      prettier,
    ],
    languageOptions: { globals: globals.browser },
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/consistent-type-imports': 'error',
      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            // Внешние пакеты, react первым
            ['^react$', '^react', '^node:', '^@?\\w'],
            // Собственные пакеты
            ['^@pavelfedorov/'],
            // Слои FSD сверху вниз, затем относительные импорты
            [
              '^@app/',
              '^@pages/',
              '^@widgets/',
              '^@features/',
              '^@entities/',
              '^\\.\\.(?!/?$)',
              '^\\.\\./?$',
              '^\\./(?=.*/)(?!/?$)',
              '^\\.(?!/?$)',
              '^\\./?$',
            ],
            // shared
            [
              '^@shared/ui',
              '^@shared/lib',
              '^@shared/hooks',
              '^@shared/api',
              '^@shared/routes',
              '^@shared/config',
              '^@shared/',
            ],
            // Сайд-эффекты и стили
            ['^\\u0000', '\\.s?css$'],
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: { project: './tsconfig.json' } },
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app' },
        ...SLICED_LAYERS.map((layer) => ({
          type: layer,
          pattern: `src/${layer}/*`,
          capture: ['slice'],
        })),
        { type: 'shared', pattern: 'src/shared/*', capture: ['segment'] },
      ],
    },
    rules: {
      // Файл в src обязан принадлежать какому-то слою
      'boundaries/no-unknown-files': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          checkUnknownLocals: true,
          message:
            'FSD: этот импорт запрещён. Можно импортировать только нижележащие слои и только через их index.ts (см. README).',
          policies: [
            ...layerPolicies,
            // Сегменты shared могут использовать друг друга
            {
              from: { element: { type: 'shared' } },
              allow: { to: { element: { type: 'shared', fileInternalPath: 'index.ts' } } },
            },
          ],
        },
      ],
    },
  },
]);
