/**
 * @file Project ESLint config.
 */

import { defineConfig } from 'eslint/config';
import globals from 'globals';

import ts from 'typescript-eslint';
import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import jsdoc from 'eslint-plugin-jsdoc';

import markdown from '@eslint/markdown';
import md from 'eslint-markdown';

import manifest from './manifest.json' with { type: 'json' };


export default defineConfig([
    { files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'] },
    { files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'], languageOptions: { globals: globals.browser } },
    {
        files: ['**/*.{js,mjs,cjs,jsx}'],
        plugins: { js },
        extends: ['js/recommended'],
        rules: {
            // Async Rules
            'no-await-in-loop': 'warn',
            'no-promise-executor-return': 'error',
            'require-atomic-updates': 'warn',

            // Array Rules
            'array-callback-return': ['error', { checkForEach: true }],

            // Object Rules
            'object-curly-spacing': ['error', 'always'],

            // Variable Rules
            'no-unused-vars': [
                'error',
                {
                    'varsIgnorePattern': '^_+$',
                    'argsIgnorePattern': '^_+$',
                },
            ],
            'prefer-const': 'error',
            'no-var': 'error',

            // Formatting Rules
            'indent': ['error', 4, { SwitchCase: 1, FunctionDeclaration: { parameters: 'first' } }],
            'no-irregular-whitespace': ['error', { skipStrings: true, skipTemplates: true }],
            'quotes': ['error', 'single'],


            'no-control-regex': 'off',
            'no-constant-condition': ['error', { checkLoops: false }],
            'require-yield': 'off',
            'no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }],
            'no-cond-assign': 'error',
            'no-unneeded-ternary': 'error',
            'no-self-compare': 'error',
            'no-template-curly-in-string': 'error',
        },
    },
    {
        files: ['**/*.d.ts'],
        plugins: { ts },
        extends: ['ts/recommendedTypeChecked'],
        rules: { },
        languageOptions: {
            parserOptions: {
                projectService: true,
            },
        },
    },
    {
        files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
        plugins: { stylistic },
        rules: {
            // Spaces Styles
            'stylistic/key-spacing': [
                'warn',
                {
                    beforeColon: false,
                    afterColon: true,
                    mode: 'strict',
                },
            ],
            'stylistic/no-trailing-spaces': 'warn',
            'stylistic/space-before-blocks': ['warn', 'always'],
            'stylistic/space-infix-ops': 'error',
            'stylistic/space-unary-ops': 'warn',
            'stylistic/switch-colon-spacing': [
                'warn',
                {
                    before: false,
                    after: true,
                },
            ],

            // Linebreak Styles
            'stylistic/eol-last': ['error', 'always'],
            'stylistic/list-style': [
                'warn',
                {
                    empty: 'always',
                    overrides: {
                        '[]': {
                            singleLine: {
                                spacing: 'never',
                                maxItems: 5,
                            },
                            multiLine: {
                                minItems: 1,
                            },
                        },
                        '{}': {
                            singleLine: {
                                spacing: 'always',
                                maxItems: 3,
                            },
                            multiLine: {
                                minItems: 1,
                            },
                        },
                        '()': {
                            singleLine: {
                                spacing: 'never',
                                maxItems: 5,
                            },
                            multiLine: {
                                minItems: 1,
                            },
                        },
                    },
                },
            ],

            // Comma Styles
            'stylistic/comma-dangle': ['warn', 'always-multiline'],
            'stylistic/comma-spacing': [
                'warn',
                {
                    before: false,
                    after: true,
                },
            ],

            // Semi Styles
            'stylistic/no-extra-semi': 'error',
            'stylistic/semi': ['error', 'always'],
            'stylistic/semi-spacing': [
                'warn',
                {
                    before: false,
                    after: true,
                },
            ],

            // Colon Styles

            // Function Styles
            'stylistic/arrow-spacing': [
                'warn',
                {
                    before: true,
                    after: true,
                },
            ],
            'stylistic/function-call-spacing': ['warn', 'never'],
        },
    },
    {
        files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
        plugins: { jsdoc },
        extends: ['jsdoc/flat/recommended-mixed'],
        rules: {
            'jsdoc/require-description': ['warn', { descriptionStyle: 'body' }],
            'jsdoc/require-throws': 'warn',
            'jsdoc/require-file-overview': 'warn',
            'jsdoc/prefer-import-tag': ['warn', { exemptTypedefs: true, enableFixer: false }],
            'jsdoc/tag-lines': ['warn', 'any', { 'startLines': 1 }],
            'jsdoc/sort-tags': [
                'warn',
                {
                    'linesBetween': 1,
                    'tagSequence': [
                        // File Overview
                        { 'tags': ['file'] },
                        { 'tags': ['author'] },
                        { 'tags': ['license', 'copyright'] },
                        { 'tags': ['module', 'exports'] },

                        // Type Defs
                        { 'tags': ['typedef'] },
                        { 'tags': ['prop'] },

                        // Functions
                        { 'tags': ['async', 'function', 'method', 'callback'] },
                        { 'tags': ['template'] },
                        { 'tags': ['param'] },
                        { 'tags': ['returns'] },
                        { 'tags': ['throws'] },
                    ],
                },
            ],
        },
    },
    {
        files: ['**/README.md'],
        plugins: {
            markdown,
            md,
        },
        extends: [
            'markdown/recommended',
            'md/recommended',
        ],
        language: 'markdown/gfm',
        rules: {
            'md/allow-heading': [
                'error',
                {
                    h1: { allow: [`^# ${manifest.display_name}$`] },
                    h2: { allow: ['^## (?:Setup|Usage)$'] },
                    h3: { allow: ['^### (?:Installation|Prerequisites|Developers|Users)$'] },
                },
            ],
            'md/no-trailing-heading-punctuation': 'error',
            'md/require-capitalization': 'error',
        },
    },
    {
        ignores: ['**/dist/**', '**/node_modules/**'],
    },
    {
        languageOptions: {
            globals: {
                SillyTavern: 'readonly',
                jQuery: 'readonly',
                $: 'readonly',
                toastr: 'readonly',
                STPALib: 'readonly',
                getUnstableContext: 'readonly',
            },
        },
    },
]);
