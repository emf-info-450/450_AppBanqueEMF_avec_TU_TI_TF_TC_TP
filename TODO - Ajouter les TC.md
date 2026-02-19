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
      'tests_integration/**',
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
      // passe en warning + autorise les variables prefixees "_" (ignorees volontairement).
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],

      // Override d'une regle "recommended" :
      // utile pendant les exercices, surtout dans les blocs catch temporaires.
      'no-empty': ['warn', { allowEmptyCatch: true }],
    },
  },
  {
    // Pour le front : on ajoute les globals navigateur.
    files: ['src/public/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },
];
```

Cette configuration :

- active les regles recommandees ESLint
- ignore les dossiers hors perimetre
- permet le code **Node** et **Browser**
- montre 2 exemples d'override pedagogiques de regles recommandees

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
    "tc": "eslint . --config tests_conformite/eslint.config.js",
    "tc:eslint": "eslint . --config tests_conformite/eslint.config.js"
  }
}
```

## 5) Lancer le test

```bash
npm run tc
```

ESLint affichera la liste des fichiers et les erreurs détectées.

## 6) Rappels importants

- **Ne mets pas** ESLint dans les dépendances de production.
- Un lint **ne remplace pas** les tests d'intégration.
- Garde les regles simples pour que les apprentis puissent comprendre les erreurs.
- Commence avec des `warn`, puis passe progressivement en `error` quand l'equipe est a l'aise.

---

Le script `tests_conformite/check-const-preference.js` peut rester dans le projet,
mais ESLint devient la vraie base des tests de conformité.
