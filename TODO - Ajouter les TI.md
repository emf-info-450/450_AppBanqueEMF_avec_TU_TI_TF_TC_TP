# Guide simple — Ajouter les tests d'intégration (Vitest)

Ce guide accompagne l'apprenti, pas à pas, pour mettre en place les tests d'intégration **Vitest** dans un projet NodeJS, en suivant la même organisation que ce projet (tests séparés sous `/tests_integration`, et **pas** dans `/tests`).

## 1) Prérequis

- NodeJS + npm installés
- Projet initialisé (ex: `package.json` déjà présent)

## 2) Installation des dépendances

Dans ce projet, Vitest et les outils associés sont en **devDependencies**.

```bash
npm install -D vitest @vitest/coverage-v8 @vitest/ui
```

Si tu utilises des helpers comme `supertest` ou `dotenv`, installe-les aussi (selon besoin).

## 3) Structure des dossiers (important)

On sépare bien les tests par type :

```text
/tests_unitaires
/tests_integration
/tests_fonctionnels
/tests_conformite
/tests_performance
```

Les tests d'intégration sont **exclusivement** dans `/tests_integration`.

## 4) Configuration Vitest

Crée `vitest.config.js` à la racine du projet (ou adapte-le) :

```js
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    setupFiles: ['./tests_integration/setup/test-env.js'],
    include: ['tests_integration/**/*.spec.js'],
    watchExclude: ['node_modules', 'mysql'],
    coverage: {
      provider: 'v8',
      reportsDirectory: 'tests_integration/reports/coverage',
      reporter: ['text', 'html', 'lcov'],
    },
    reporters: [
      'default',
      'verbose',
      ['html', { outputDir: 'tests_integration/reports' }],
    ],
    testTimeout: 20000,
    sequence: { concurrent: false },
    fileParallelism: false,
  },
});
```

### Setup d'environnement des tests

Crée `tests_integration/setup/test-env.js` :

```js
process.env.NODE_ENV = 'test';
import { config } from 'dotenv';
config({ path: '.env.tests_integration' });
```

Ce fichier permet de **charger les variables d'environnement dédiées** aux tests d'intégration (ex: `.env.tests_integration`).

## 5) Scripts npm utiles

Dans `package.json` :

```json
{
  "scripts": {
    "test": "vitest",
    "test:watch": "vitest --watch",
    "test:ci": "vitest run --reporter=default --reporter=junit --outputFile=tests_integration/reports/junit.xml"
  },
  "directories": {
    "test": "tests_integration"
  }
}
```

## 6) Entrées utiles dans `launch.json`

Ces entrées facilitent le lancement et le debug depuis VS Code :

```json
{
  "name": "tests d'intégration => Vitest en mode console (npm test)",
  "type": "node-terminal",
  "request": "launch",
  "command": "npm test -- --run",
  "cwd": "${workspaceFolder}",
  "env": { "NODE_ENV": "test" }
}
```

```json
{
  "name": "tests d'intégration => Vitest en mode UI (vitest ui)",
  "type": "node-terminal",
  "request": "launch",
  "command": "npx vitest --ui",
  "cwd": "${workspaceFolder}",
  "env": { "NODE_ENV": "test" }
}
```

```json
{
  "name": "tests d'intégration => Vitest (debug complet)",
  "type": "node",
  "request": "launch",
  "program": "${workspaceFolder}/node_modules/vitest/vitest.mjs",
  "args": ["run", "--config", "${workspaceFolder}/vitest.config.js"],
  "cwd": "${workspaceFolder}",
  "env": { "NODE_ENV": "test" },
  "console": "integratedTerminal",
  "smartStep": true,
  "autoAttachChildProcesses": true
}
```

## 7) Ton tout premier test ultra simple

Crée un fichier `tests_integration/demo/premier-test.spec.js` :

```js
import { describe, it, expect } from 'vitest';

describe('Premier test Vitest', () => {
  it('additionne correctement 1 + 1', () => {
    expect(1 + 1).toBe(2);
  });
});
```

Puis exécute :

```bash
npm test -- --run
```

Tu dois voir un test vert. Ensuite, crée tes vrais tests d'intégration dans `/tests_integration/api/...` comme dans ce projet.

## 8) Rappels importants

- **Ne mets pas** les tests d'intégration dans `/tests`.
- **Sépare** clairement les tests d'intégration des tests end to end (fonctionnels).
- Utilise un `.env.tests_integration` dédié pour ne pas impacter les données réelles.
- Les tests d'intégration doivent être **courts**, **isolés**, et rapides à exécuter.

## 9) Liens utiles (prise en main)

- Documentation Vitest (getting started) : <https://vitest.dev/guide/>
- API Vitest (assertions, mocks, etc.) : <https://vitest.dev/api/>
- Configuration Vitest : <https://vitest.dev/config/>
- Debugging dans VS Code : <https://code.visualstudio.com/docs/nodejs/nodejs-debugging>

---

Ce projet fournit déjà un exemple complet d'organisation et de configuration. Tu peux t'en inspirer directement pour structurer tes propres tests d'intégration.
