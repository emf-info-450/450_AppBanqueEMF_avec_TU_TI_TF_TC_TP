import js from '@eslint/js';
import globals from 'globals';

export default [
    // Base recommended rules from ESLint (syntax errors, unused vars, etc.)
    js.configs.recommended,
    {
        // Ignore generated/third‑party folders
        ignores: [
            'node_modules/**',
            'mysql/**',
            'tests_unitaires/**',
            'tests_fonctionnels/**',
            'tests_performance/**',
            'tests_integration/**'
        ],
    },
    {
        // Configuration par defaut pour le code NodeJS :
        // - autorise la syntaxe moderne
        // - autorise import/export
        // - declare les globals Node (process, __dirname, Buffer, etc.)
        files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.node,
            },
        },
    },
    {
        // Configuration specifique pour le front (navigateur) :
        // - declare window, document, fetch, etc.
        // Sans ca, ESLint croirait que ces variables n'existent pas.
        files: ['src/public/**/*.js'],
        languageOptions: {
            globals: {
                ...globals.browser,
            },
        },
    },
];
