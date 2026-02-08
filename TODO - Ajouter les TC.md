# Guide simple — Ajouter les tests de conformité (ESLint)

Ce guide accompagne l'apprenti, pas à pas, pour mettre en place un **lint** avec ESLint.
Le but est d'appliquer des **bonnes pratiques** et de détecter les erreurs de code avant même d'exécuter l'application.

## 1) C'est quoi un test de conformité ?

Un test de conformité vérifie que le code respecte des **règles de qualité** :

- variables non utilisées
- erreurs de syntaxe
- incohérences courantes
- style de code basique

Ce n'est pas un test fonctionnel : on ne teste pas le comportement, on vérifie la qualité du code.

## 2) Installation des dépendances

ESLint doit être en **devDependencies** :

```bash
npm install -D eslint @eslint/js globals
```

## 3) Créer la configuration ESLint

Crée un fichier `tests_conformite/eslint.config.js` :

```js
import js from '@eslint/js';
import globals from 'globals';

export default [
  // Regles de base recommandees par ESLint (erreurs, variables inutilisees, etc.)
  js.configs.recommended,
  {
    // On ignore les dossiers generes ou trop bruyants
    ignores: [
      'node_modules/**',
      'mysql/**',
      'tests_fonctionnels/cypress/videos/**',
      'tests_fonctionnels/cypress/screenshots/**',
      'tests_integration/reports/**',
    ],
  },
  {
    // Configuration par defaut pour le code NodeJS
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
    // Configuration specifique pour le front (navigateur)
    files: ['src/public/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },
];
```

Cette configuration :

- active les règles recommandées ESLint
- ignore les dossiers générés (vidéos, reports, etc.)
- permet le code **Node** et **Browser**
- ignore tout le dossier des tests d'intégration pour rester simple

### Pourquoi 2 blocs (Node et Browser) ?

ESLint vérifie que toutes les variables utilisées existent.
Le code backend tourne en **NodeJS** (ex: `process`, `__dirname`) alors que le front tourne dans le **navigateur**
(ex: `window`, `document`, `fetch`).

Ces blocs disent à ESLint :

- pour le back, ces variables Node existent bien
- pour le front, ces variables navigateur existent bien

Sans cela, ESLint afficherait des faux positifs du type "window is not defined".

## 4) Ajouter un script npm

Le script npm sert de **raccourci** pour lancer ESLint facilement et de façon cohérente avec les autres tests.

Dans `package.json` :

```json
{
  "scripts": {
    "test:conformite": "eslint . --config tests_conformite/eslint.config.js"
  }
}
```

## 5) Lancer le test

```bash
npm run test:conformite
```

ESLint affichera la liste des fichiers et les erreurs détectées.

## 6) Rappels importants

- **Ne mets pas** ESLint dans les dépendances de production.
- Un lint **ne remplace pas** les tests d'intégration.
- Garde les regles simples pour que les apprentis puissent comprendre les erreurs.

---

Le script `tests_conformite/check-const-preference.js` peut rester dans le projet,
mais ESLint devient la vraie base des tests de conformité.
