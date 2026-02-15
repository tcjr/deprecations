/**
 * Debugging:
 *   https://eslint.org/docs/latest/use/configure/debug
 *  ----------------------------------------------------
 *
 *   Print a file's calculated configuration
 *
 *     npx eslint --print-config path/to/file.js
 *
 *   Inspecting the config
 *
 *     npx eslint --inspect-config
 *
 */
import globals from 'globals';
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';

import ts from 'typescript-eslint';

import ember from 'eslint-plugin-ember/recommended';

import eslintConfigPrettier from 'eslint-config-prettier';
import qunit from 'eslint-plugin-qunit';
import n from 'eslint-plugin-n';

import babelParser from '@babel/eslint-parser/experimental-worker';

import markdown from '@eslint/markdown';
import frontmatterSchema from 'eslint-plugin-markdown-frontmatter-schema';
const FULL_VERSION = '^\\d+\\.\\d+\\.\\d+$';

const parserOptions = {
  esm: {
    js: {
      ecmaFeatures: { modules: true },
      ecmaVersion: 'latest',
    },
    ts: {
      projectService: true,
      tsconfigRootDir: import.meta.dirname,
    },
  },
};

export default defineConfig([
  globalIgnores(['dist/', 'coverage/', '!**/.*']),
  js.configs.recommended,
  ember.configs.base,
  ember.configs.gjs,
  ember.configs.gts,
  eslintConfigPrettier,
  /**
   * https://eslint.org/docs/latest/use/configure/configuration-files#configuring-linter-options
   */
  {
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
    },
  },
  {
    files: ['**/*.js'],
    languageOptions: {
      parser: babelParser,
    },
  },
  {
    files: ['**/*.{js,gjs}'],
    languageOptions: {
      parserOptions: parserOptions.esm.js,
      globals: {
        ...globals.browser,
      },
    },
  },
  {
    files: ['**/*.{ts,gts}'],
    languageOptions: {
      parser: ember.parser,
      parserOptions: parserOptions.esm.ts,
      globals: {
        ...globals.browser,
      },
    },
    extends: [...ts.configs.recommendedTypeChecked, ember.configs.gts],
    rules: {
      'ember/no-empty-glimmer-component-classes': 'off',
    },
  },
  {
    files: ['tests/**/*-test.{js,gjs,ts,gts}'],
    plugins: {
      qunit,
    },
  },
  /**
   * CJS node files
   */
  {
    files: ['**/*.cjs', 'config/**/*.js', 'ember-cli-build.js'],
    plugins: {
      n,
    },

    languageOptions: {
      sourceType: 'script',
      ecmaVersion: 'latest',
      globals: {
        ...globals.node,
      },
    },
  },
  /**
   * ESM node files
   */
  {
    files: ['**/*.mjs'],
    plugins: {
      n,
    },

    languageOptions: {
      sourceType: 'module',
      ecmaVersion: 'latest',
      parserOptions: parserOptions.esm.js,
      globals: {
        ...globals.node,
      },
    },
  },
  /**
   * Content markdown files
   */
  {
    language: 'markdown/gfm',
    plugins: {
      markdown,
      'frontmatter-schema': frontmatterSchema,
    },
    languageOptions: { frontmatter: 'yaml' },
    files: ['content/**/*.md'],
    rules: {
      'frontmatter-schema/frontmatter-schema': [
        'error',
        {
          defaultSchema: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              since: {
                type: 'string',
                // We want to ensure that since version strings are either
                // full, 3-part versions OR the two special strings.
                // See also: https://github.com/ember-learn/deprecation-app/issues/902
                oneOf: [
                  { pattern: FULL_VERSION },
                  { enum: ['Upcoming Features', 'Glimmer Internals'] },
                ],
              },
              until: {
                type: 'string',
                // Until strings need to be 3-parts
                pattern: FULL_VERSION,
              },
              displayId: { type: 'string' },
            },
            required: ['title', 'since', 'until'],
          },
        },
      ],

      // Rule added to overcome a bug https://github.com/eslint/json/issues/56
      'no-irregular-whitespace': 'off',
    },
  },
]);
