import js from '@eslint/js';
import globals from 'globals';

export default [
    // Base recommandee ESLint : erreurs communes + oublis classiques.
    js.configs.recommended,
    {
        // On evite de polluer le lint avec des dossiers externes ou hors perimetre.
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
        // Configuration unique du projet : uniquement des fichiers .js.
        files: ['**/*.js'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: globals.node,
        },
        rules: {
            // Override d'une regle "recommended" :
            // - passe en warning pour aider les apprentis a avancer progressivement
            // - autorise les variables/params prefixes par "_" (valeur volontairement ignoree)
            'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],

            // Override d'une regle "recommended" :
            // un bloc vide peut arriver de maniere pedagogique dans un catch en cours d'exercice.
            'no-empty': ['warn', { allowEmptyCatch: true }],
            
            // Override d'une regle "recommended" :
            // Regle de style : on impose les points-virgules pour eviter les erreurs d'insertion automatique.
            'semi': ['warn', 'always']
        },
    },
    {
        // Pour le front : on ajoute les globals navigateur.
        // On conserve aussi les globals Node pour ne pas perdre "process" si utilise cote front.
        files: ['src/public/**/*.js'],
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.browser,
            },
        },
    },
];
