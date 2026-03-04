# Guide simple — Ajouter les tests end to end (fonctionnels) (Cypress)

Ce guide accompagne l'apprenti, pas à pas, pour mettre en place les tests end to end (fonctionnels) **Cypress** dans un projet NodeJS, en suivant la même organisation que ce projet (tests séparés sous `/tests_fonctionnels`, et **pas** dans `/tests`).

## 1) Prérequis

- NodeJS + npm installés
- Projet initialisé (ex: `package.json` déjà présent)
- L'application doit pouvoir tourner en local (frontend + backend si besoin)

## 2) Installation des dépendances

Cypress doit être en **devDependencies** :

```bash
npm install -D cypress
```

## 3) Structure des dossiers (important)

On sépare bien les tests par type :

```text
/tests_unitaires
/tests_integration
/tests_fonctionnels
/tests_conformite
/tests_performance
```

Les tests end to end (fonctionnels) sont **exclusivement** dans `/tests_fonctionnels`.

## 4) Configuration Cypress

Crée `cypress.config.js` à la racine du projet (ou adapte-le) :

```js
import { defineConfig } from 'cypress';

export default defineConfig({
  video: true,
  screenshotOnRunFailure: true,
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
    supportFile: 'tests_fonctionnels/cypress/support/e2e.js',
  },
});
```

Cette config indique à Cypress d'utiliser le dossier `tests_fonctionnels` au lieu du dossier par défaut `cypress/`.

## 5) Scripts npm utiles

Dans `package.json` :

```json
{
  "scripts": {
    "test:e2e": "cypress run",
    "test:e2e:open": "cypress open"
  }
}
```

## 6) Entrées utiles dans `launch.json`

Ces entrées facilitent le lancement depuis VS Code :

```json
{
  "name": "Tests end to end => Cypress en mode interactif",
  "type": "node-terminal",
  "request": "launch",
  "command": "npx cypress open",
  "cwd": "${workspaceFolder}",
  "env": { "NODE_ENV": "test" }
}
```

```json
{
  "name": "Tests end to end => Cypress en mode console",
  "type": "node-terminal",
  "request": "launch",
  "command": "npx cypress run",
  "cwd": "${workspaceFolder}",
  "env": { "NODE_ENV": "test" }
}
```

## 7) Ton tout premier test end to end (fonctionnel) ultra simple

1) Démarre l'application (backend + frontend) en local.
2) Crée un fichier `tests_fonctionnels/cypress/e2e/premier-test.cy.js` :

```js
describe('Premier test Cypress', () => {
  it('affiche la page d\'accueil', () => {
    cy.visit('http://localhost:3000');
    cy.contains('Banque').should('be.visible');
  });
});
```

3) Lance Cypress :

```bash
npx cypress open
```

Ou en mode console :

```bash
npx cypress run
```

Tu dois voir un test vert. Ensuite, crée tes vrais tests end to end (fonctionnels) dans `tests_fonctionnels/cypress/e2e`.

## 8) Rappels importants

- **Ne mets pas** les tests end to end dans `/tests`.
- **Sépare** clairement les tests end to end des tests d'intégration.
- Les tests end to end doivent vérifier le parcours utilisateur (UI + API si besoin).
- Lance l'application avant d'exécuter les tests end to end.

## 9) Liens utiles (prise en main)

- Documentation Cypress (getting started) : <https://docs.cypress.io/guides/getting-started/installing-cypress>
- Configuration Cypress : <https://docs.cypress.io/guides/references/configuration>
- Ecrire des tests E2E : <https://docs.cypress.io/guides/end-to-end-testing/writing-your-first-end-to-end-test>
- Debugging : <https://docs.cypress.io/guides/guides/debugging>
- Debugging dans VS Code : <https://code.visualstudio.com/docs/nodejs/nodejs-debugging>

---

Ce projet fournit déjà un exemple complet d'organisation et de configuration. Tu peux t'en inspirer directement pour structurer tes propres tests end to end (fonctionnels).
