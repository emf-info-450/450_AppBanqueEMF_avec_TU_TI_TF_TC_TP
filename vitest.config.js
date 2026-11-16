import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'node',
        setupFiles: ['./tests_integration/setup/test-env.js'],
        include: ['tests_integration/**/*.spec.js'],
        watchExclude: [
            'node_modules',
            'mysql'
        ],
        coverage: {
            provider: 'v8',
            reportsDirectory: 'tests_integration/reports/coverage',
            reporter: ['text', 'html', 'lcov'],
        },

        //
        // Pour toujours voir un rapport détaillé
        //
        // reporters: ['default', 'verbose'],
        reporters: [
            'default',
            'verbose',
            ['html', { outputDir: 'tests_integration/reports' }],
        ],
        //
        // MEGA IMPORTANT car sinon la BD sera effacé par un test qui remettrait la BD dans son état initial
        // alors qu'un autre test est en train d'espérer la présence des tables...
        // => fileParallelism: false
        // => concurrent: false
        //
        testTimeout: 20000,
        sequence: {
            concurrent: false,
        },
        fileParallelism: false,
    },
});
