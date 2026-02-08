# Guide simple — Ajouter les tests de performance (K6)

Ce guide accompagne l'apprenti, pas à pas, pour mettre en place un test de performance **K6** dans un projet NodeJS, en gardant la même organisation que ce projet (tests séparés sous `/tests_performance`).

## 1) Prérequis

- NodeJS + npm installés
- Projet initialisé (ex: `package.json` déjà présent)
- L'application doit pouvoir tourner en local (backend + base de données)
- **K6 installé en prérequis** sur la machine

Exemples d'installation (selon l'OS) :

- macOS : `brew install k6`
- Windows (choco) : `choco install k6`
- Linux (apt) : `sudo apt install k6`

## 2) C'est quoi K6 ?

K6 est un outil de **tests de performance**. On écrit un script JavaScript qui simule des utilisateurs qui appellent une API.
L'outil lance ces appels en parallèle, mesure les temps de réponse et calcule des statistiques (p95, taux d'erreur, etc.).
L'objectif n'est pas de tester la logique métier, mais de vérifier **la rapidité** et **la stabilité** de l'application sous charge.

## 3) Structure des dossiers (important)

On sépare bien les tests par type :

```text
/tests_unitaires
/tests_integration
/tests_fonctionnels
/tests_conformite
/tests_performance
```

Les tests de performance sont **exclusivement** dans `/tests_performance`.

## 4) Créer un premier test K6 simple

Ce test fait une **simulation de charge** (petite montée + pic + retour au calme) et vérifie :

- que l'API répond bien (statut 200)
- que les temps de réponse restent sous un seuil (100 ms ici)
Créer un fichier `tests_performance/k6-load.js` :

```js
import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
const MAX_RESPONSE_MS = 50;

export const options = {
  stages: [
    { duration: '3s', target: 10 },   // chauffe
    { duration: '10s', target: 1000 }, // pic de charge
    { duration: '10s', target: 10 },  // retour au calme
    { duration: '3s', target: 0 },    // descente
  ],
  thresholds: {
    http_req_failed: ['rate<0.005'],   // <0.5% d'erreurs
    http_req_duration: [`p(95)<${MAX_RESPONSE_MS}`], // 95% des req < 50ms
  },
};

export default function () {
  const res = http.get(`${BASE_URL}/api/banque/comptes`);
  check(res, {
    'status 200': (r) => r.status === 200,
    'response time < 50ms': (r) => r.timings.duration < MAX_RESPONSE_MS,
  });
  sleep(1);
}
```

## 5) Ajouter un script npm

Le script npm sert de **raccourci**. Au lieu de taper la commande K6 complète, on lance simplement `npm run test:perf`.
Cela rend l'exécution plus facile et plus cohérente avec les autres tests du projet.

Dans `package.json` :

```json
{
  "scripts": {
    "test:perf": "k6 run tests_performance/k6-load.js"
  }
}
```

## 6) Lancer le test

1) Démarre l'application (backend + base de données)
2) Lance le test :

```bash
npm run test:perf
```

Optionnel (autre URL) :

```bash
BASE_URL=http://localhost:3000 npm run test:perf
```

## 7) Rappels importants

- **Ne mets pas** les tests de performance dans `/tests`.
- **Sépare** clairement les tests de performance des tests d'intégration et fonctionnels.
- Un test de performance valide le **temps de réponse** et le **taux d'erreur**, pas la logique métier.
- Garde des seuils simples et compréhensibles pour les apprentis.

---

Ce projet fournit déjà la structure des dossiers. Tu peux t'en inspirer directement pour tes propres tests de performance.
