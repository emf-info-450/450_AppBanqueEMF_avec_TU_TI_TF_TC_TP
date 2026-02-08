import { defineConfig } from "cypress";

export default defineConfig({
    video: true,                 // enregistre une vidéo par spec en mode run
    screenshotOnRunFailure: true, // conserve aussi les captures auto en cas d'échec
    screenshotsFolder: 'tests_fonctionnels/cypress/screenshots',
    videosFolder: 'tests_fonctionnels/cypress/videos',
    e2e: {
        specPattern: 'tests_fonctionnels/cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
        fixturesFolder: 'tests_fonctionnels/cypress/fixtures',
        screenshotsFolder: 'tests_fonctionnels/cypress/screenshots',
        videosFolder: 'tests_fonctionnels/cypress/videos',
        downloadsFolder: 'tests_fonctionnels/cypress/downloads',
        setupNodeEvents(on, config) {
            // plugins si besoin
            return config;
        },
        supportFile: 'tests_fonctionnels/cypress/support/e2e.js', // ou .js selon ton projet
    },
});
