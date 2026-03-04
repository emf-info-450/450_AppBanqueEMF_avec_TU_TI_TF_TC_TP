# Guide simple — Ajouter les tests unitaires (Jest)

Ce guide accompagne l'apprenti, pas à pas, pour mettre en place les tests unitaires **Jest** dans un projet NodeJS, en suivant la même organisation que ce projet (tests séparés sous `/tests_unitaires`, et **pas** dans `/tests`).

## 1) Prérequis

- NodeJS + npm installés
- Projet initialisé (ex: `package.json` déjà présent)

## 2) Installation des dépendances

Dans ce projet, Jest est une **devDependency**.

```bash
npm install -D jest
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

Les tests unitaires sont **exclusivement** dans `/tests_unitaires`.

## 4) Configuration Jest

Crée `jest.config.js` à la racine du projet (ou adapte-le) :

```js
export default {
  testEnvironment: 'node',
  roots: ['<rootDir>/tests_unitaires'],
  testMatch: ['**/*.spec.js'],
};
```

Ce projet est en **ESM** (`"type": "module"`), donc la config Jest est elle aussi en ESM (`export default`).

## 5) Scripts npm utiles

Dans `package.json` :

```json
{
  "scripts": {
    "tu": "NODE_OPTIONS=--experimental-vm-modules jest",
    "tu:console": "NODE_OPTIONS=--experimental-vm-modules jest",
    "tu:ui": "NODE_OPTIONS=--experimental-vm-modules jest --watch"
  }
}
```

- `tu` / `tu:console` : exécution classique dans la console
- `tu:ui` : mode interactif (interface plus conviviale dans le terminal)

## 6) Entrées utiles dans `launch.json`

Ces entrées facilitent le lancement et le debug depuis VS Code :

```json
{
  "name": "tests unitaires => Jest en mode console (npm run tu)",
  "type": "node-terminal",
  "request": "launch",
  "command": "npm run tu",
  "cwd": "${workspaceFolder}",
  "env": { "NODE_ENV": "test" }
}
```

```json
{
  "name": "tests unitaires => Jest en mode interactif (npm run tu:ui)",
  "type": "node-terminal",
  "request": "launch",
  "command": "npm run tu:ui",
  "cwd": "${workspaceFolder}",
  "env": { "NODE_ENV": "test" }
}
```

## 7) Ton tout premier test ultra simple

Crée un fichier `tests_unitaires/demo/premier-test.spec.js` :

```js
import { describe, it, expect } from '@jest/globals';

describe('Premier test Jest', () => {
  it('additionne correctement 1 + 1', () => {
    expect(1 + 1).toBe(2);
  });
});
```

Puis exécute :

```bash
npm run tu
```

Tu dois voir un test vert. Ensuite, crée tes vrais tests unitaires dans `/tests_unitaires/...`.

## 8) Rappels importants

- **Ne mets pas** les tests unitaires dans `/tests`.
- **Sépare** clairement les tests unitaires des tests d'intégration et des tests end to end (fonctionnels).
- En ESM, tes fichiers de tests utilisent `import` (pas `require`).
- L'option `NODE_OPTIONS=--experimental-vm-modules` évite l'erreur `Cannot use import statement outside a module`.

## 9) Liens utiles (prise en main)

- Documentation Jest (getting started) : <https://jestjs.io/docs/getting-started>
- Configuration Jest : <https://jestjs.io/docs/configuration>
- CLI Jest : <https://jestjs.io/docs/cli>
- Debugging dans VS Code : <https://code.visualstudio.com/docs/nodejs/nodejs-debugging>

---

Ce projet fournit déjà un exemple complet d'organisation et de configuration. Tu peux t'en inspirer directement pour structurer tes propres tests unitaires.
