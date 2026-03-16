# Concept de Test – Banque EMF
_Version 1.1_ 

## 1. Objectifs de test

### 1.1 Contexte

L'application Banque EMF est une application web à but pédagogique. Elle simule un environnement bancaire permettant de créer des clients et leur donner des comptes, transférer, verser ou retirer des montants.

### 1.2 Objectifs de test

Les tests pour cette application ont été implémentés avec un but pédagogique pour avoir un exemple concret des tests à différents niveaux.

- Vérifier le respect des bonnes pratiques dans le code
- Vérifier le bon résultat de la fonction formaterNomClient et le traitement correct de ses cas limites
- Vérifier le bon fonctionnement des API et l'interaction avec la BD
- Vérifier que l'app s'affiche correctement pour l'utilisateur et la fonctionnalité globale
- Vérifier la performance de l'app lors d'une montée en charge

### 1.2 Références

- [Standards d'entreprise](https://emfinfo.notion.site/standards-d-entreprise-2763af38719780a79fb4ce85b455eda0)

## 2. Stratégie

Dans ce projet, le but étant démonstratif, les tests sont répartis dans les différentes catégories de manière relativement équitable. La quantité de tests unitaires est donc limitée par rapport à un projet réel, bien que cela dépende grandement de l'application.

Les tests sont intégrés dans des pipelines GitHub Actions.

## 3. Objet testé

- Application : Banque EMF
- Version : 1.0.7
- Environnement cible : Environnement de tests éphémère sur GitHub Actions
- Données : mysql/banque-tests.sql

## 4 Types de tests

### 4.1 Types et niveaux de test

Types et niveaux de tests couverts dans ce projet:

- Fonctionnels
  - Tests unitaires (jest et vitest)
  - Tests d’intégration (vitest)
  - Tests end-to-end (cypress)
- Non fonctionnels :
  - Tests de performance (K6 et cypress)
  - Tests de conformité (ESLint)

### 4.2 Périmètre exclu (Out of Scope)

- Le projet ne comporte pas de tests d'acceptation utilisateurs
- Le projet ne comporte pas de tests de sécurité

## 5. Environnement de test

Les tests sont exécutés automatiquement dans le cadre de l’intégration continue à l’aide de GitHub Actions.
L’environnement de test est *automatisé, reproductible et éphémère* : il est recréé intégralement à chaque exécution de la pipeline afin de garantir l’isolation et la fiabilité des tests.

### 5.1 Infrastructure et Outils

L’environnement de test se compose des éléments suivants :

| Composant | Description |
|---|---|
|Système d’exploitation | Ubuntu Linux (ubuntu-latest) fourni par GitHub Actions |
|Runtime applicatif | Node.js 20+|
|Outil de tests | ESLint 9+ (conformité) <br> jest 30+ (unitaire) <br> vitest 4.0.6+ (unitaire et intégration) <br> cypress 15.5+ (E2E) <br> k6 1.6+ (performance)|
|Navigateur utilisé pour les tests | Google Chrome|
|Base de données | MySQL 8.4 (conteneur Docker exécuté comme service GitHub Actions)|
|CI/CD | GitHub Actions|

L’application testée est démarrée automatiquement dans l’environnement CI avant l’exécution des tests.

### 5.2 Données de test

Données disponibles dans `mysql/banque-tests.sql`.

Une instance MySQL est démarrée dans la pipeline sous forme de service conteneurisé.

Configuration principale :

|Paramètre|Valeur|
|---|---|
|Host|127.0.0.1|
|Port|3307|
|Base de données|db_banque_emf_tests|
|Utilisateur applicatif|emf|
|Mot de passe | emf123|

### 5.3 Automatisation

Les tests sont déclenchés automatiquement lors :

- d’un push sur les branches main et develop
- d’une pull request sur toute branche

Chaque exécution s’effectue dans un runner GitHub hébergé sous Linux (Ubuntu).

Les tests peuvent également être lancés manuellement dans VSCode à l'aide des commandes enregistrées dans `.vscode/launch.json` (utile pour le développement).

## 6. Description des cas de test

### Tests de conformité

|                   ID | Suite / Fichier (logique)           | Type                                | Cible          | Cas de test (intitulé)                                  | Préconditions / Entrées                                                                        | Résultat attendu                                                                                                       |
| -------------------: | ----------------------------------- | ----------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|                 [C-01](../../tests_conformite/check-const_preference.js) | Conformité `let/var` sous `./src`   | Conformité (script Node)            | Code source    | Détecter usage de `let`/`var` dans `./src`              | Parcourt `../src` + extensions JS/TS…                                                          | Si aucune occurrence → message ✅ ; sinon liste des occurrences + exitCode=1                                            |
|                 [C-02](../../tests_conformite/eslint.config.js) | Conformité ESLint (`eslint.config.js`) | Conformité (ESLint)                 | Code source    | Vérifier conformité aux règles ESLint du projet        | Exécuter `eslint` sur les fichiers `.js` du projet (hors dossiers ignorés définis dans `eslint.config.js`) | Aucune erreur ESLint bloquante. Les règles personnalisées (`no-unused-vars`, `no-empty`, `semi`) sont appliquées ; warnings possibles mais pas d'échec si configuration respectée. |


### Tests unitaires Banque EMF

|                   ID | Suite / Fichier (logique)           | Type                                | Cible          | Cas de test (intitulé)                                  | Préconditions / Entrées                                                                        | Résultat attendu                                                                                                       |
| -------------------: | ----------------------------------- | ----------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|         [UNIT-UTIL-01](../../tests_unitaires/utils.spec.js#L6) | `formaterNomClient`                 | Unitaire (Jest)                     | Utilitaire JS  | Formate prénom/nom standard                             | ('john','wick')                                                                                | 'John WICK'                                                                                                            |
|         [UNIT-UTIL-02](../../tests_unitaires/utils.spec.js#L10)  | `formaterNomClient`                | Unitaire (Jest)                     | Utilitaire JS  | Ignore espaces + normalise casse                        | ('  aLICE  ','  duPONT ')                                                                      | 'Alice DUPONT'                                                                                                         |
|         [UNIT-UTIL-03](../../tests_unitaires/utils.spec.js#L14)   | `formaterNomClient`               | Unitaire (Jest)                     | Utilitaire JS  | Retourne null si types invalides                        | (null,'wick'), ('john',undefined), (123,'wick')                                                | `null`                                                                                                                 |
|         [UNIT-UTIL-04](../../tests_unitaires/utils.spec.js#L20)    | `formaterNomClient`              | Unitaire (Jest)                     | Utilitaire JS  | Retourne null si vide après trim                        | ('   ','wick'), ('john','   ')                                                                 | `null`                                                                                                                 |
|         [UNIT-UTIL-05](../../tests_unitaires/utils.spec.js#L36)   | `formaterNomClient`               | Unitaire (Jest)                     | Utilitaire JS  | Tests complets poussés (combinatoire + limites)         | 100 combinaisons de valeurs “wrong”; puis cas limites (1 lettre, accents, caractères spéciaux) | Toutes combinaisons “wrong” → `null`; cas limites → format attendu (ex: 'É ÉÈÊË', conservation caractères spéciaux)    |


### Tests d'intégration (et unitaires) API + DB

|                   ID | Suite / Fichier (logique)           | Type                                | Cible          | Cas de test (intitulé)                                  | Préconditions / Entrées                                                                        | Résultat attendu                                                                                                       |
| -------------------: | ----------------------------------- | ----------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|     [API-CLIENT-CREER-01](../../tests_integration/api/banque/client-creer.spec.js#L14) | `POST /api/banque/client/creer`     | Intégration API                     | API clients    | 406 si nom manquant                                     | Body `{ prenom: 'Jean' }`                                                                      | Status 406, `success=false`, message contient “nom”                                                                    |
|     [API-CLIENT-CREER-02](../../tests_integration/api/banque/client-creer.spec.js#L24) | `POST /api/banque/client/creer`     | Intégration API                     | API clients    | 406 si prénom manquant                                  | Body `{ nom: 'Dupont' }`                                                                       | Status 406, `success=false`, message contient “prenom”                                                                 |
|     [API-CLIENT-CREER-03](../../tests_integration/api/banque/client-creer.spec.js#L34) | `POST /api/banque/client/creer`     | Intégration API + DB                | API + MySQL    | Crée un client et retourne 200 + vérif DB               | Body `{ nom, prenom }` uniques                                                                 | Status 200, `success=true`, `pk_client` number ; en DB `t_clients` contient nom/prenom                                 |
|     [API-CLIENT-CREER-04](../../tests_integration/api/banque/client-creer.spec.js#L55) | `POST /api/banque/client/creer`     | Intégration API (erreur simulée)    | API clients    | 500 si création échoue                                  | Spy `mysql_pool.query` reject “insert failed”                                                  | Status 500, `success=false`, message contient “insert failed”                                                          |
|     [API-CLIENT-LISTE-01](../../tests_integration/api/banque/clients-liste.spec.js#L13) | `GET /api/banque/clients`           | Intégration API                     | API clients    | Retourne liste clients 200                              | GET                                                                                            | Status 200, body `{success:true, message:string, clients:Array}`                                                       |
|     [API-CLIENT-LISTE-02](../../tests_integration/api/banque/clients-liste.spec.js#L24) | `GET /api/banque/clients`           | Intégration API (erreur simulée)    | API clients    | 500 si lecture DB échoue                                | Spy `mysql_pool.execute` reject “db down”                                                      | Status 500, `success=false`, message contient “db down”                                                                |
|     [API-COMPTE-CREER-01](../../tests_integration/api/banque/compte-creer.spec.js#L20) | `POST /api/banque/compte/creer`     | Intégration API                     | API comptes    | 406 si `pk_client` manquant                             | Body `{ iban: ... }`                                                                           | Status 406, `success=false`, message contient “pk_client”                                                              |
|     [API-COMPTE-CREER-02](../../tests_integration/api/banque/compte-creer.spec.js#L30) | `POST /api/banque/compte/creer`     | Intégration API                     | API comptes    | 406 si `iban` manquant                                  | Body `{ pk_client: 1 }`                                                                        | Status 406, `success=false`, message contient “iban”                                                                   |
|     [API-COMPTE-CREER-03](../../tests_integration/api/banque/compte-creer.spec.js#L40) | `POST /api/banque/compte/creer`     | Intégration API + DB                | API + MySQL    | Crée un compte (iban unique) et retourne 200 + vérif DB | Body `{ pk_client:1, iban: unique }`                                                           | Status 200, `success=true`, `pk_compte` number ; en DB `t_comptes` contient l’iban                                     |
|     [API-COMPTE-CREER-04](../../tests_integration/api/banque/compte-creer.spec.js#L61) | `POST /api/banque/compte/creer`     | Intégration API (erreur DB simulée) | API comptes    | 500 si création DB échoue (mock connection.query)       | Spy `getConnection()` puis `connection.query` reject “insert failed”                           | Status 500, `success=false`                                                                                            |
|    [UNIT-COMPTE-CREER-01](../../tests_integration/api/banque/compte-creer.unit.spec.js#L40) | `compteCreer controller (unit)`     | Unitaire                            | Contrôleur     | Valide paramètres requis                                | `req.body {pk_client:null, iban:null}`                                                         | Répond 406 + `success:false`; ne demande pas de connexion DB                                                           |
|    [UNIT-COMPTE-CREER-02](../../tests_integration/api/banque/compte-creer.unit.spec.js#L51) | `compteCreer controller (unit)`     | Unitaire                            | Contrôleur     | Insert OK → commit + retour 200 pk_compte               | mock query: insertId=987 + 2e query ok                                                         | beginTransaction + commit appelés; rollback non; release oui; status 200; `pk_compte=987`                              |
|    [UNIT-COMPTE-CREER-03](../../tests_integration/api/banque/compte-creer.unit.spec.js#L73) | `compteCreer controller (unit)`     | Unitaire                            | Contrôleur     | Échec 2e écriture → rollback + 500                      | 1ère query ok, 2e reject                                                                       | rollback appelé; commit non; status 500; `success:false`                                                               |                    
|    [API-COMPTE-FERMER-01](../../tests_integration/api/banque/compte-fermer.spec.js#L13) | `DELETE /api/banque/compte/fermer`  | Intégration API                     | API comptes    | 400 si iban manquant                                    | Body `{}`                                                                                      | Status 400, `success=false`, message contient “iban”                                                                   |
|    [API-COMPTE-FERMER-02](../../tests_integration/api/banque/compte-fermer.spec.js#L21) | `DELETE /api/banque/compte/fermer`  | Intégration API + DB                | API + MySQL    | Ferme un compte existant → 200 + vérifs DB              | Crée compte puis DELETE avec iban                                                              | Status 200 success; DB: `est_ferme=1`, `solde='0.00'`; mouvements contient “Fermeture du compte”                       |
|    [API-COMPTE-FERMER-03](../../tests_integration/api/banque/compte-fermer.spec.js#L46) | `DELETE /api/banque/compte/fermer`  | Intégration API                     | API comptes    | 500 si compte introuvable                               | DELETE iban aléatoire                                                                          | Status 500, `success=false`, message contient “Le compte n'a pas pu être fermé”                                        |
|    [API-COMPTE-DETAIL-01](../../tests_integration/api/banque/compte-par-iban.spec.js#L12) | `GET /api/banque/compte/:iban`      | Intégration API + DB                | API + MySQL    | Retourne détail compte existant + mouvements            | Crée compte, set solde=250, GET                                                                | Status 200; `compte` contient iban/nom/prenom; solde=250; `mouvements` est Array                                       |
|    [API-COMPTE-DETAIL-02](../../tests_integration/api/banque/compte-par-iban.spec.js#L36) | `GET /api/banque/compte/:iban`      | Intégration API (erreur simulée)    | API comptes    | 500 si DB renvoie erreur                                | Spy `mysql_pool.execute` reject “db error”                                                     | Status 500, `success=false`, message contient “db error”                                                               |
| [UNIT-COMPTE-PAR-IBAN-01](../../tests_integration/api/banque/compte-par-iban.unit.spec.js#L26) | `compte-par-iban controller (unit)` | Unitaire                            | Contrôleur     | 400 si iban manquant                                    | `req.params {}`                                                                                | Status 400; `success:false`; `execute` non appelé                                                                      |
| [UNIT-COMPTE-PAR-IBAN-02](../../tests_integration/api/banque/compte-par-iban.unit.spec.js#L37) | `compte-par-iban controller (unit)` | Unitaire                            | Contrôleur     | 200 si données trouvées + mouvements                    | mock execute: 1ère retourne compte, 2e retourne mouvements                                     | Status 200; `success:true`; `compte.iban='CHTEST'`; `mouvements` Array; execute appelé 2x                              |
| [UNIT-COMPTE-PAR-IBAN-03](../../tests_integration/api/banque/compte-par-iban.unit.spec.js#L64) | `compte-par-iban controller (unit)` | Unitaire                            | Contrôleur     | 500 si requête échoue                                   | execute reject “db failure”                                                                    | Status 500; `success:false`; `compte:null`, `mouvements:null`   |
|   [API-COMPTE-RETIRER-01](../../tests_integration/api/banque/compte-retirer-montant.spec.js#L13) | `POST /api/banque/compte/retirer`   | Intégration API                     | API comptes    | 406 si iban manquant                                    | Body `{ montant:50 }`                                                                          | Status 406; `success:false`; message contient “iban”                                                                   |
|   [API-COMPTE-RETIRER-02](../../tests_integration/api/banque/compte-retirer-montant.spec.js#L21) | `POST /api/banque/compte/retirer`   | Intégration API                     | API comptes    | 406 si montant invalide                                 | Body `{ iban:'INVALID', montant:-10 }`                                                         | Status 406; `success:false`; message contient “montant”                                                                |
|   [API-COMPTE-RETIRER-03](../../tests_integration/api/banque/compte-retirer-montant.spec.js#L31) | `POST /api/banque/compte/retirer`   | Intégration API + DB                | API + MySQL    | Retire montant + enregistre mouvement                   | Crée compte, set solde=100, retire 30                                                          | Status 200; solde=70; mouvements contient “Retrait en liquide” montant=30                                              |
|   [API-COMPTE-RETIRER-04](../../tests_integration/api/banque/compte-retirer-montant.spec.js#L56) | `POST /api/banque/compte/retirer`   | Intégration API                     | API comptes    | 500 si compte introuvable                               | iban aléatoire + montant 50                                                                    | Status 500; `success:false`; message contient “n'a pas pu être effectué”                                               |
|   [API-COMPTE-RETIRER-05](../../tests_integration/api/banque/compte-retirer-montant.spec.js) | `POST /api/banque/compte/retirer`   | Intégration API                     | API comptes    | 409 si solde insuffisant                               | iban aléatoire + montant 50                                                                    | Status 409; `success:false`; message contient “solde insuffisant”                                               |
|    [API-COMPTE-VERSER-01](../../tests_integration/api/banque/compte-verser-montant.spec.js#L13) | `POST /api/banque/compte/verser`    | Intégration API                     | API comptes    | 406 si iban manquant                                    | Body `{ montant:40 }`                                                                          | Status 406; `success:false`; message contient “iban”                                                                   |
|    [API-COMPTE-VERSER-02](../../tests_integration/api/banque/compte-verser-montant.spec.js#L21) | `POST /api/banque/compte/verser`    | Intégration API                     | API comptes    | 406 si montant invalide                                 | Body `{ iban:'INVALID', montant:-20 }`                                                         | Status 406; `success:false`; message contient “montant”                                                                |
|    [API-COMPTE-VERSER-03](../../tests_integration/api/banque/compte-verser-montant.spec.js#L31) | `POST /api/banque/compte/verser`    | Intégration API + DB                | API + MySQL    | Verse montant + enregistre mouvement                    | Crée compte, verse 80                                                                          | Status 200; solde=80; mouvements contient “Versement en liquide” montant=80                                            |
|    [API-COMPTE-VERSER-04](../../tests_integration/api/banque/compte-verser-montant.spec.js#L54) | `POST /api/banque/compte/verser`    | Intégration API                     | API comptes    | 500 si compte introuvable                               | iban aléatoire + montant 50                                                                    | Status 500; `success:false`; message contient “n'a pas pu être effectué”                                               |
|  [API-COMPTE-VIREMENT-01](../../tests_integration/api/banque/compte-virement.spec.js#L14) | `POST /api/banque/compte/virement`  | Intégration API                     | API comptes    | 406 si iban source manquant                             | Body `{ iban_destination, montant }`                                                           | Status 406; `success:false`; message contient “iban source”                                                            |
|  [API-COMPTE-VIREMENT-02](../../tests_integration/api/banque/compte-virement.spec.js#L24) | `POST /api/banque/compte/virement`  | Intégration API                     | API comptes    | 406 si iban destination manquant                        | Body `{ iban_source, montant }`                                                                | Status 406; `success:false`; message contient “iban destination”                                                       |
|  [API-COMPTE-VIREMENT-03](../../tests_integration/api/banque/compte-virement.spec.js#L34) | `POST /api/banque/compte/virement`  | Intégration API                     | API comptes    | 406 si ibans identiques                                 | Body `{ iban_source:'CHSAME', iban_destination:'CHSAME', montant:10 }`                         | Status 406; `success:false`; message contient “différents”                                                             |
|  [API-COMPTE-VIREMENT-04](../../tests_integration/api/banque/compte-virement.spec.js#L44) | `POST /api/banque/compte/virement`  | Intégration API                     | API comptes    | 406 si montant invalide                                 | Body `{ iban_source, iban_destination, montant:-5 }`                                           | Status 406; `success:false`; message contient “montant”                                                                |
|  [API-COMPTE-VIREMENT-05](../../tests_integration/api/banque/compte-virement.spec.js#L54) | `POST /api/banque/compte/virement`  | Intégration API + DB                | API + MySQL    | Virement entre deux comptes                             | Crée 2 comptes, set solde source=200, virement=60                                              | Status 200; message “Virement effectué…”; solde source=140, dest=60; mouvements source contient “Virement” montant=60  |
|  [API-COMPTE-VIREMENT-06](../../tests_integration/api/banque/compte-virement.spec.js#L89) | `POST /api/banque/compte/virement`  | Intégration API                     | API comptes    | 500 si un des comptes introuvable                       | Source existe solde 50, destination inconnue                                                   | Status 500; `success:false`; message contient “n'ont pas pu être mis à jour”                                           |
|     [API-COMPTE-LISTE-01](../../tests_integration/api/banque/compte-liste.spec.js#L16) | `GET /api/banque/comptes`           | Intégration API                     | API comptes    | Retourne liste comptes 200                              | GET                                                                                            | Status 200; body `{success:true, message:string, comptes:Array}`                                                       |
|     [API-COMPTE-LISTE-02](../../tests_integration/api/banque/compte-liste.spec.js#L27) | `GET /api/banque/comptes`           | Intégration API (erreur simulée)    | API comptes    | 500 si lecture DB échoue (mock execute)                 | Spy `mysql_pool.execute` throw “db down”                                                       | Status 500; `success:false`; message contient “db down”                                                                |

### Tests end-to-end

|                   ID | Suite / Fichier (logique)           | Type                                | Cible          | Cas de test (intitulé)                                  | Préconditions / Entrées                                                                        | Résultat attendu                                                                                                       |
| -------------------: | ----------------------------------- | ----------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|                [UI-01](../../tests_fonctionnels/cypress/e2e/banque_emf_fonctionnalites.cy.js#L12) | Cypress – BanqueEMF (batterie 1)    | Fonctionnel UI (E2E)                | Page d’accueil | Vérification du contenu initial de la page              | `cy.visit('/')`                                                                                | Logo présent + alt match “logo de la banque”; table comptes visible + 6 lignes; bouton Refresh visible texte “Refresh” |
|                [UI-02](../../tests_fonctionnels/cypress/e2e/banque_emf_fonctionnalites.cy.js#L40) | Cypress – BanqueEMF (batterie 1)    | Fonctionnel UI (E2E)                | UI comptes     | Chargement des comptes via bouton “Refresh”             | Cliquer `#idBtnActionRefreshComptes`                                                           | Table visible, tbody tr > 1                                                                                            |
|                [UI-03](../../tests_fonctionnels/cypress/e2e/banque_emf_fonctionnalites.cy.js#L58) | Cypress – BanqueEMF (batterie 1)    | Fonctionnel UI (E2E)                | UI clients     | Création d’un nouveau client via UI                     | Saisir nom/prénom aléatoires, cliquer “Créer client”, puis “Refresh liste clients”             | Le client apparaît dans la combobox `#idListeClients` (option contient “Prenom NOM”)                                   |

### Tests de performance

|                   ID | Suite / Fichier (logique)           | Type                                | Cible          | Cas de test (intitulé)                                  | Préconditions / Entrées                                                                        | Résultat attendu                                                                                                       |
| -------------------: | ----------------------------------- | ----------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|           [UI-PERF-01](../../tests_fonctionnels/cypress/e2e/banque_emf_performance.cy.js#L58) | Cypress – BanqueEMF (perf)          | Fonctionnel UI + perf               | UI comptes     | Refresh des comptes en < 800 ms (critère UI)            | Marque perf start/end, clique Refresh, attend tbody tr > 1                                     | Mesure `performance` : durée < 800ms                                                                                   |
|         [PERF-LOAD-01](../../tests_performance/k6-load.js) | k6 `GET /api/banque/comptes`        | Charge / performance                | API comptes    | Test de charge + SLA 95% < 50ms                         | Stages 10→1000→10 VU; seuils k6                                                                | Taux d’erreur <0.5% et p95 durée < 50ms; checks: status 200 + durée < 50ms                                             |

## 7 Cadre du test

### 7.1 Conditions de test

Les outils suivants doivent être présents:

- Docker pour lancer les conteneurs MySQL et PHPMyAdmin
- Node.js
- K6
- Données de test fournies avec le projet

### 7.2 Classification des défauts

Les défauts constatés seront classés selon leur gravité d'après l'échelle suivante:

| No                                  | Catégorie de défauts | Description                                                                                                                                                                  |
| ----------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <span style="color:green">0 </span> | Sans erreur          | Irréprochable et conforme aux exigences                                                                                                                                      |
| 1                                   | Défaut insignifiant  | Utilisation possible et utilité avérée ; aucun défaut ne devrait toutefois survenir                                                                                          |
| 2                                   | Défaut léger         | Utilisation possible ; l’utilité n’est que légèrement réduite                                                                                                                |
| 3                                   | Défaut grave         | Utilisation encore possible ; l’utilité est très limitée                                                                                                                     |
| <span style="color:red">4 </span>   | Défaut critique      | Inutilisable ; les fonctionnalités principales ne sont pas assurées ; impossibilité d’assumer la responsabilité de la mise en service (par ex. pour des raisons de sécurité) |

## 8. Clôture des tests

### 8.1 Critères de sortie

- 100 % des critères d’acceptation couverts

### 8.2 Suivi et métriques

- Avancement des tests
- Taux de succès/échec

### 8.3 Livrables finaux

- Rapports de test des différents systèmes
- Protocole de tests selon modèle
