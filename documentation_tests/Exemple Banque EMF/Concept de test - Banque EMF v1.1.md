# Concept de test – Banque EMF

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

### 1.3 Références

- [Standards d'entreprise](https://emfinfo.notion.site/standards-d-entreprise-2763af38719780a79fb4ce85b455eda0)

## 2. Stratégie

Dans ce projet, le but étant démonstratif, les tests sont répartis dans les différentes catégories de manière relativement équitable. La quantité de tests unitaires est donc limitée par rapport à un projet réel, bien que cela dépende grandement de l'application.

Les suites Jest, Vitest, Cypress et ESLint sont intégrées à GitHub Actions. Le contrôle maison `C-01` et les tests de charge k6 complètent cette automatisation par des exécutions locales.

## 3. Objet testé

- Application : Banque EMF
- Version : La dernière disponible
- Environnement cible : GitHub Actions pour les suites intégrées à la CI et environnement local de tests pour les contrôles complémentaires
- Données : [mysql/banque-tests.sql](../../mysql/banque-tests.sql)

## 4. Types de tests

### 4.1 Types et niveaux de test

Types et niveaux de tests couverts dans ce projet :

- Fonctionnels
  - Tests unitaires (Jest et Vitest)
  - Tests d’intégration (Vitest)
  - Tests end-to-end (Cypress)
- Non fonctionnels :
  - Tests de performance (k6 et Cypress)
  - Tests de conformité (ESLint)

### 4.2 Périmètre exclu (Out of Scope)

- Le projet ne comporte pas de tests d'acceptation utilisateurs
- Le projet ne comporte pas de tests de sécurité

## 5. Environnement de test

Les workflows GitHub Actions automatisent les suites Jest, Vitest, Cypress et ESLint. Le contrôle maison `C-01` et le scénario de charge k6 se lancent séparément en local ; ils ne sont pas intégrés aux workflows actuels.

### 5.1 Infrastructure et outils

Le tableau décrit la configuration actuelle du projet. Les versions réellement employées, ou reconstituées pour les exemples historiques, sont détaillées composant par composant dans chaque protocole.

| Composant | Référence de configuration |
| --- | --- |
| Système d’exploitation CI | Ubuntu Linux, runner `ubuntu-latest`. Le protocole précise la version d'Ubuntu et l'image utilisée, car cet alias évolue. |
| Runtime applicatif | Node.js selon [`.nvmrc`](../../.nvmrc) ; npm relevé lors de la campagne. |
| Outils de test | Jest, Vitest, Supertest, Cypress et ESLint : versions exactes dans [`package-lock.json`](../../package-lock.json), installées par `npm ci`. k6 est installé séparément. |
| Navigateur E2E | Google Chrome headless en CI ; sa version est relevée dans l'environnement de la campagne. |
| Base de données CI | MySQL, version fixée dans les workflows [TI](../../.github/workflows/tests_integration.yml) et [TF](../../.github/workflows/tests_fonctionnels.yml). |
| Base de données locale | MySQL via [`docker-compose.tests.yml`](../../docker-compose.tests.yml) ; phpMyAdmin est une interface facultative, sans rôle dans les assertions. |
| Automatisation | GitHub Actions ; configuration des quatre workflows dans [`.github/workflows`](../../.github/workflows). |

### 5.2 Données de test et isolation

Les jobs CI Vitest et Cypress initialisent chacun leur propre service MySQL éphémère avec [`mysql/banque-tests.sql`](../../mysql/banque-tests.sql). Les jobs Jest et ESLint n'utilisent pas de base. Le protocole conserve le lien vers la révision exacte du script SQL utilisé.

| Paramètre | Valeur |
| --- | --- |
| Host depuis le runner / poste local | `127.0.0.1` |
| Port publié | `3307` (port interne du conteneur : `3306`) |
| Base de données | `db_banque_emf_tests` |
| Utilisateur applicatif | `emf` |
| Mot de passe de démonstration | `emf123` |

En local, démarrer l'environnement avec `docker compose -f docker-compose.tests.yml up -d --build`. phpMyAdmin est accessible sur le port `8081`. Le volume MySQL local persiste entre deux lancements : l'initialisation SQL ne supprime pas les enregistrements supplémentaires créés par les tests. Vérifier les données avant une nouvelle campagne, notamment les six comptes attendus par `UI-01`. L'isolation éphémère décrite pour la CI ne s'applique donc pas automatiquement à l'exécution locale.

### 5.3 Automatisation et commandes

Les quatre workflows se déclenchent lors d'un push sur `main` ou `develop`, ainsi que lors des pull requests correspondant aux filtres des fichiers YAML. Chaque job utilise son propre runner Ubuntu. Les commandes npm peuvent aussi être exécutées dans un terminal local ; plusieurs configurations sont disponibles dans [`.vscode/launch.json`](../../.vscode/launch.json).

| Outil | Commande | Exécution locale / CI | Serveur / BD nécessaires |
| :--- | :--- | :--- | --- |
| Jest (TU) | `npm run tu` | Locale et CI : [TU - Jest](../../.github/workflows/tests_unitaires.yml) | Aucun serveur ni BD. |
| Vitest + Supertest (TI et TU de contrôleurs) | `npm run ti:junit-report` | Locale et CI : [TI - vitest](../../.github/workflows/tests_integration.yml) | Tests API : MySQL de tests ; application importée par Supertest, sans serveur à démarrer séparément. Les six TU de contrôleurs utilisent des mocks. |
| Cypress (TF et mesure UI) | Local : `npm run tf:console -- --browser chrome` ; CI : action `cypress-io/github-action` | Locale et CI : [TF - Cypress](../../.github/workflows/tests_fonctionnels.yml) | Serveur HTTP sur le port `3000`, MySQL de tests et navigateur. La CI démarre le serveur avec `npm start`. |
| ESLint (`C-02`) | `npm run tc` | Locale et CI : [TC - ESLint](../../.github/workflows/tests_conformite.yml) | Aucun serveur ni BD. |
| Script Node.js (`C-01`) | `npm run tc:autre` | Locale ; hors CI | Aucun serveur ni BD ; revue humaine des occurrences signalées. |
| k6 (`PERF-LOAD-01`) | `npm run tp:perf` | Locale ; hors CI | k6 installé, serveur HTTP et MySQL de tests ; cible par défaut `http://localhost:3000`. |

Configurer les variables d'environnement de test avant les commandes locales : `NODE_ENV=test` pour Vitest ; serveur dirigé vers la BD de tests pour Cypress et k6. En CI, les variables et l'initialisation sont prises en charge par les workflows. Seul le job Cypress démarre un serveur applicatif séparé.

## 6. Description des cas de test

### Tests de conformité

|                   ID | Suite / Fichier (logique)           | Type                                | Cible          | Cas de test (intitulé)                                  | Préconditions / Entrées                                                                        | Résultat attendu                                                                                                       |
| -------------------: | ----------------------------------- | ----------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|                 <a name="cas-c-01"></a> [C-01](../../tests_conformite/check-const-preference.js) | Conformité `let/var` sous `./src`   | Conformité (script Node)            | Code source    | Détecter usage inapproprié de `let`/`var` dans `./src`              | Parcourt `./src` depuis la racine + extensions JS/TS…                                                          | Si aucune occurrence inappropriée → message ✅ ; sinon liste de ces occurrences                                            |
|                 <a name="cas-c-02"></a> [C-02](../../tests_conformite/eslint.config.js) | Conformité ESLint (`eslint.config.js`) | Conformité (ESLint)                 | Code source    | Vérifier conformité aux règles ESLint du projet        | Exécuter `eslint` sur les fichiers `.js` du projet (hors dossiers ignorés définis dans `eslint.config.js`) | Aucune erreur ESLint bloquante. Les règles personnalisées (`no-unused-vars`, `no-empty`, `semi`) sont appliquées ; warnings possibles mais pas d'échec si configuration respectée. |

**Portée de `C-01`** : les libellés ci-dessus expriment l'objectif de la revue. Le script actuel signale les déclarations `let`/`var` détectées par une recherche textuelle ; il ne détermine pas si leur usage est approprié. Une revue humaine distingue les déclarations justifiées de celles qui pourraient devenir `const`. La présence d'occurrences produit un avertissement, sans échec automatique ; un code de sortie `1` est réservé à une erreur d'exécution du script.

### Tests unitaires Banque EMF

|                   ID | Suite / Fichier (logique)           | Type                                | Cible          | Cas de test (intitulé)                                  | Préconditions / Entrées                                                                        | Résultat attendu                                                                                                       |
| -------------------: | ----------------------------------- | ----------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|         <a name="cas-unit-util-01"></a> [UNIT-UTIL-01](../../tests_unitaires/utils.spec.js#L6) | `formaterNomClient`                 | Unitaire (Jest)                     | Utilitaire JS  | Formate prénom/nom standard                             | ('john','wick')                                                                                | 'John WICK'                                                                                                            |
|         <a name="cas-unit-util-02"></a> [UNIT-UTIL-02](../../tests_unitaires/utils.spec.js#L10)  | `formaterNomClient`                | Unitaire (Jest)                     | Utilitaire JS  | Ignore espaces + normalise casse                        | ('  aLICE  ','  duPONT ')                                                                      | 'Alice DUPONT'                                                                                                         |
|         <a name="cas-unit-util-03"></a> [UNIT-UTIL-03](../../tests_unitaires/utils.spec.js#L14)   | `formaterNomClient`               | Unitaire (Jest)                     | Utilitaire JS  | Retourne null si types invalides                        | (null,'wick'), ('john',undefined), (123,'wick')                                                | `null`                                                                                                                 |
|         <a name="cas-unit-util-04"></a> [UNIT-UTIL-04](../../tests_unitaires/utils.spec.js#L20)    | `formaterNomClient`              | Unitaire (Jest)                     | Utilitaire JS  | Retourne null si vide après trim                        | ('   ','wick'), ('john','   ')                                                                 | `null`                                                                                                                 |
|         <a name="cas-unit-util-05"></a> [UNIT-UTIL-05](../../tests_unitaires/utils.spec.js#L133)   | `formaterNomClient`               | Unitaire (Jest)                     | Utilitaire JS  | Tests complets poussés (combinatoire + limites)         | 100 combinaisons de valeurs “wrong”; puis cas limites (1 lettre, accents, caractères spéciaux) | Toutes combinaisons “wrong” → `null`; cas limites → format attendu (ex: 'É ÉÈÊË', conservation caractères spéciaux)    |

### Tests d'intégration (et unitaires) API + DB

**Lecture de l'implémentation actuelle (Banque EMF 2.0.4)** : les 37 tests exécutés par Vitest dans 11 fichiers comprennent **31 tests API et six tests unitaires de contrôleurs avec mocks**. Ces six tests se répartissent entre [compte-creer.unit.spec.js](../../tests_integration/api/banque/compte-creer.unit.spec.js) et [compte-par-iban.unit.spec.js](../../tests_integration/api/banque/compte-par-iban.unit.spec.js), à raison de trois cas par fichier. Le dossier et les commandes nommés `tests_integration` / `ti` regroupent donc les deux niveaux. Les cinq tests Jest de `formaterNomClient` sont comptés séparément. Ce décompte concerne les tests actuellement implémentés, pas les cas seulement prévus dans le concept.

|                   ID | Suite / Fichier (logique)           | Type                                | Cible          | Cas de test (intitulé)                                  | Préconditions / Entrées                                                                        | Résultat attendu                                                                                                       |
| -------------------: | ----------------------------------- | ----------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|     <a name="cas-api-client-creer-01"></a> [API-CLIENT-CREER-01](../../tests_integration/api/banque/client-creer.spec.js#L14) | `POST /api/banque/client/creer`     | Intégration API                     | API clients    | 406 si nom manquant                                     | Body `{ prenom: 'Jean' }`                                                                      | Status 406, `success=false`, message contient “nom”                                                                    |
|     <a name="cas-api-client-creer-02"></a> [API-CLIENT-CREER-02](../../tests_integration/api/banque/client-creer.spec.js#L24) | `POST /api/banque/client/creer`     | Intégration API                     | API clients    | 406 si prénom manquant                                  | Body `{ nom: 'Dupont' }`                                                                       | Status 406, `success=false`, message contient “prenom”                                                                 |
|     <a name="cas-api-client-creer-03"></a> [API-CLIENT-CREER-03](../../tests_integration/api/banque/client-creer.spec.js#L34) | `POST /api/banque/client/creer`     | Intégration API + DB                | API + MySQL    | Crée un client et retourne 200 + vérif DB               | Body `{ nom, prenom }` uniques                                                                 | Status 200, `success=true`, `pk_client` number ; en DB `t_clients` contient nom/prenom                                 |
|     <a name="cas-api-client-creer-04"></a> [API-CLIENT-CREER-04](../../tests_integration/api/banque/client-creer.spec.js#L55) | `POST /api/banque/client/creer`     | Intégration API (erreur simulée)    | API clients    | 500 si création échoue                                  | Spy `mysql_pool.query` reject “insert failed”                                                  | Status 500, `success=false`, message contient “insert failed”                                                          |
|     <a name="cas-api-client-liste-01"></a> [API-CLIENT-LISTE-01](../../tests_integration/api/banque/clients-liste.spec.js#L13) | `GET /api/banque/clients`           | Intégration API                     | API clients    | Retourne liste clients 200                              | GET                                                                                            | Status 200, body `{success:true, message:string, clients:Array}`                                                       |
|     <a name="cas-api-client-liste-02"></a> [API-CLIENT-LISTE-02](../../tests_integration/api/banque/clients-liste.spec.js#L24) | `GET /api/banque/clients`           | Intégration API (erreur simulée)    | API clients    | 500 si lecture DB échoue                                | Spy `mysql_pool.execute` reject “db down”                                                      | Status 500, `success=false`, message contient “db down”                                                                |
|     <a name="cas-api-compte-creer-01"></a> [API-COMPTE-CREER-01](../../tests_integration/api/banque/compte-creer.spec.js#L20) | `POST /api/banque/compte/creer`     | Intégration API                     | API comptes    | 406 si `pk_client` manquant                             | Body `{ iban: ... }`                                                                           | Status 406, `success=false`, message contient “pk_client”                                                              |
|     <a name="cas-api-compte-creer-02"></a> [API-COMPTE-CREER-02](../../tests_integration/api/banque/compte-creer.spec.js#L30) | `POST /api/banque/compte/creer`     | Intégration API                     | API comptes    | 406 si `iban` manquant                                  | Body `{ pk_client: 1 }`                                                                        | Status 406, `success=false`, message contient “iban”                                                                   |
|     <a name="cas-api-compte-creer-03"></a> [API-COMPTE-CREER-03](../../tests_integration/api/banque/compte-creer.spec.js#L40) | `POST /api/banque/compte/creer`     | Intégration API + DB                | API + MySQL    | Crée un compte (iban unique) et retourne 200 + vérif DB | Body `{ pk_client:1, iban: unique }`                                                           | Status 200, `success=true`, `pk_compte` number ; en DB `t_comptes` contient l’iban                                     |
|     <a name="cas-api-compte-creer-04"></a> [API-COMPTE-CREER-04](../../tests_integration/api/banque/compte-creer.spec.js#L61) | `POST /api/banque/compte/creer`     | Intégration API (erreur DB simulée) | API comptes    | 500 si création DB échoue (mock connection.query)       | Spy `getConnection()` puis `connection.query` reject “insert failed”                           | Status 500, `success=false`                                                                                            |
|    <a name="cas-unit-compte-creer-01"></a> [UNIT-COMPTE-CREER-01](../../tests_integration/api/banque/compte-creer.unit.spec.js#L40) | `compteCreer controller (unit)`     | Unitaire                            | Contrôleur     | Valide paramètres requis                                | `req.body {pk_client:null, iban:null}`                                                         | Répond 406 + `success:false`; ne demande pas de connexion DB                                                           |
|    <a name="cas-unit-compte-creer-02"></a> [UNIT-COMPTE-CREER-02](../../tests_integration/api/banque/compte-creer.unit.spec.js#L51) | `compteCreer controller (unit)`     | Unitaire                            | Contrôleur     | Insert OK → commit + retour 200 pk_compte               | mock query: insertId=987 + 2e query ok                                                         | beginTransaction + commit appelés; rollback non; release oui; status 200; `pk_compte=987`                              |
|    <a name="cas-unit-compte-creer-03"></a> [UNIT-COMPTE-CREER-03](../../tests_integration/api/banque/compte-creer.unit.spec.js#L73) | `compteCreer controller (unit)`     | Unitaire                            | Contrôleur     | Échec 2e écriture → rollback + 500                      | 1ère query ok, 2e reject                                                                       | rollback appelé; commit non; status 500; `success:false`                                                               |
|    <a name="cas-api-compte-fermer-01"></a> [API-COMPTE-FERMER-01](../../tests_integration/api/banque/compte-fermer.spec.js#L13) | `DELETE /api/banque/compte/fermer`  | Intégration API                     | API comptes    | 400 si iban manquant                                    | Body `{}`                                                                                      | Status 400, `success=false`, message contient “iban”                                                                   |
|    <a name="cas-api-compte-fermer-02"></a> [API-COMPTE-FERMER-02](../../tests_integration/api/banque/compte-fermer.spec.js#L21) | `DELETE /api/banque/compte/fermer`  | Intégration API + DB                | API + MySQL    | Ferme un compte existant → 200 + vérifs DB              | Crée compte puis DELETE avec iban                                                              | Status 200 success; DB: `est_ferme=1`, `solde='0.00'`; mouvements contient “Fermeture du compte”                       |
|    <a name="cas-api-compte-fermer-03"></a> [API-COMPTE-FERMER-03](../../tests_integration/api/banque/compte-fermer.spec.js#L46) | `DELETE /api/banque/compte/fermer`  | Intégration API                     | API comptes    | 500 si compte introuvable                               | DELETE iban aléatoire                                                                          | Status 500, `success=false`, message contient “Le compte n'a pas pu être fermé”                                        |
|    <a name="cas-api-compte-detail-01"></a> [API-COMPTE-DETAIL-01](../../tests_integration/api/banque/compte-par-iban.spec.js#L12) | `GET /api/banque/compte/:iban`      | Intégration API + DB                | API + MySQL    | Retourne détail compte existant + mouvements            | Crée compte, set solde=250, GET                                                                | Status 200; `compte` contient iban/nom/prenom; solde=250; `mouvements` est Array                                       |
|    <a name="cas-api-compte-detail-02"></a> [API-COMPTE-DETAIL-02](../../tests_integration/api/banque/compte-par-iban.spec.js#L36) | `GET /api/banque/compte/:iban`      | Intégration API (erreur simulée)    | API comptes    | 500 si DB renvoie erreur                                | Spy `mysql_pool.execute` reject “db error”                                                     | Status 500, `success=false`, message contient “db error”                                                               |
| <a name="cas-unit-compte-par-iban-01"></a> [UNIT-COMPTE-PAR-IBAN-01](../../tests_integration/api/banque/compte-par-iban.unit.spec.js#L26) | `compte-par-iban controller (unit)` | Unitaire                            | Contrôleur     | 400 si iban manquant                                    | `req.params {}`                                                                                | Status 400; `success:false`; `execute` non appelé                                                                      |
| <a name="cas-unit-compte-par-iban-02"></a> [UNIT-COMPTE-PAR-IBAN-02](../../tests_integration/api/banque/compte-par-iban.unit.spec.js#L37) | `compte-par-iban controller (unit)` | Unitaire                            | Contrôleur     | 200 si données trouvées + mouvements                    | mock execute: 1ère retourne compte, 2e retourne mouvements                                     | Status 200; `success:true`; `compte.iban='CHTEST'`; `mouvements` Array; execute appelé 2x                              |
| <a name="cas-unit-compte-par-iban-03"></a> [UNIT-COMPTE-PAR-IBAN-03](../../tests_integration/api/banque/compte-par-iban.unit.spec.js#L64) | `compte-par-iban controller (unit)` | Unitaire                            | Contrôleur     | 500 si requête échoue                                   | execute reject “db failure”                                                                    | Status 500; `success:false`; `compte:null`, `mouvements:null`   |
|   <a name="cas-api-compte-retirer-01"></a> [API-COMPTE-RETIRER-01](../../tests_integration/api/banque/compte-retirer-montant.spec.js#L13) | `POST /api/banque/compte/retirer`   | Intégration API                     | API comptes    | 406 si iban manquant                                    | Body `{ montant:50 }`                                                                          | Status 406; `success:false`; message contient “iban”                                                                   |
|   <a name="cas-api-compte-retirer-02"></a> [API-COMPTE-RETIRER-02](../../tests_integration/api/banque/compte-retirer-montant.spec.js#L21) | `POST /api/banque/compte/retirer`   | Intégration API                     | API comptes    | 406 si montant invalide                                 | Body `{ iban:'INVALID', montant:-10 }`                                                         | Status 406; `success:false`; message contient “montant”                                                                |
|   <a name="cas-api-compte-retirer-03"></a> [API-COMPTE-RETIRER-03](../../tests_integration/api/banque/compte-retirer-montant.spec.js#L31) | `POST /api/banque/compte/retirer`   | Intégration API + DB                | API + MySQL    | Retire montant + enregistre mouvement                   | Crée compte, set solde=100, retire 30                                                          | Status 200; solde=70; mouvements contient “Retrait en liquide” montant=30                                              |
|   <a name="cas-api-compte-retirer-04"></a> [API-COMPTE-RETIRER-04](../../tests_integration/api/banque/compte-retirer-montant.spec.js#L56) | `POST /api/banque/compte/retirer`   | Intégration API                     | API comptes    | 500 si compte introuvable                               | iban aléatoire + montant 50                                                                    | Status 500; `success:false`; message contient “n'a pas pu être effectué”                                               |
|   <a name="cas-api-compte-retirer-05"></a> [API-COMPTE-RETIRER-05](../../tests_integration/api/banque/compte-retirer-montant.spec.js) | `POST /api/banque/compte/retirer`   | Intégration API                     | API comptes    | 409 si solde insuffisant                               | iban aléatoire + montant 50                                                                    | Status 409; `success:false`; message contient “solde insuffisant”                                               |
|    <a name="cas-api-compte-verser-01"></a> [API-COMPTE-VERSER-01](../../tests_integration/api/banque/compte-verser-montant.spec.js#L13) | `POST /api/banque/compte/verser`    | Intégration API                     | API comptes    | 406 si iban manquant                                    | Body `{ montant:40 }`                                                                          | Status 406; `success:false`; message contient “iban”                                                                   |
|    <a name="cas-api-compte-verser-02"></a> [API-COMPTE-VERSER-02](../../tests_integration/api/banque/compte-verser-montant.spec.js#L21) | `POST /api/banque/compte/verser`    | Intégration API                     | API comptes    | 406 si montant invalide                                 | Body `{ iban:'INVALID', montant:-20 }`                                                         | Status 406; `success:false`; message contient “montant”                                                                |
|    <a name="cas-api-compte-verser-03"></a> [API-COMPTE-VERSER-03](../../tests_integration/api/banque/compte-verser-montant.spec.js#L31) | `POST /api/banque/compte/verser`    | Intégration API + DB                | API + MySQL    | Verse montant + enregistre mouvement                    | Crée compte, verse 80                                                                          | Status 200; solde=80; mouvements contient “Versement en liquide” montant=80                                            |
|    <a name="cas-api-compte-verser-04"></a> [API-COMPTE-VERSER-04](../../tests_integration/api/banque/compte-verser-montant.spec.js#L54) | `POST /api/banque/compte/verser`    | Intégration API                     | API comptes    | 500 si compte introuvable                               | iban aléatoire + montant 50                                                                    | Status 500; `success:false`; message contient “n'a pas pu être effectué”                                               |
|  <a name="cas-api-compte-virement-01"></a> [API-COMPTE-VIREMENT-01](../../tests_integration/api/banque/compte-virement.spec.js#L14) | `POST /api/banque/compte/virement`  | Intégration API                     | API comptes    | 406 si iban source manquant                             | Body `{ iban_destination, montant }`                                                           | Status 406; `success:false`; message contient “iban source”                                                            |
|  <a name="cas-api-compte-virement-02"></a> [API-COMPTE-VIREMENT-02](../../tests_integration/api/banque/compte-virement.spec.js#L24) | `POST /api/banque/compte/virement`  | Intégration API                     | API comptes    | 406 si iban destination manquant                        | Body `{ iban_source, montant }`                                                                | Status 406; `success:false`; message contient “iban destination”                                                       |
|  <a name="cas-api-compte-virement-03"></a> [API-COMPTE-VIREMENT-03](../../tests_integration/api/banque/compte-virement.spec.js#L34) | `POST /api/banque/compte/virement`  | Intégration API                     | API comptes    | 406 si ibans identiques                                 | Body `{ iban_source:'CHSAME', iban_destination:'CHSAME', montant:10 }`                         | Status 406; `success:false`; message contient “différents”                                                             |
|  <a name="cas-api-compte-virement-04"></a> [API-COMPTE-VIREMENT-04](../../tests_integration/api/banque/compte-virement.spec.js#L44) | `POST /api/banque/compte/virement`  | Intégration API                     | API comptes    | 406 si montant invalide                                 | Body `{ iban_source, iban_destination, montant:-5 }`                                           | Status 406; `success:false`; message contient “montant”                                                                |
|  <a name="cas-api-compte-virement-05"></a> [API-COMPTE-VIREMENT-05](../../tests_integration/api/banque/compte-virement.spec.js#L54) | `POST /api/banque/compte/virement`  | Intégration API + DB                | API + MySQL    | Virement entre deux comptes                             | Crée 2 comptes, set solde source=200, virement=60                                              | Status 200; message “Virement effectué…”; solde source=140, dest=60; mouvements source contient “Virement” montant=60  |
|  <a name="cas-api-compte-virement-06"></a> [API-COMPTE-VIREMENT-06](../../tests_integration/api/banque/compte-virement.spec.js#L89) | `POST /api/banque/compte/virement`  | Intégration API                     | API comptes    | 500 si un des comptes introuvable                       | Source existe solde 50, destination inconnue                                                   | Status 500; `success:false`; message contient “n'ont pas pu être mis à jour”                                           |
|     <a name="cas-api-compte-liste-01"></a> [API-COMPTE-LISTE-01](../../tests_integration/api/banque/comptes-liste.spec.js#L16) | `GET /api/banque/comptes`           | Intégration API                     | API comptes    | Retourne liste comptes 200                              | GET                                                                                            | Status 200; body `{success:true, message:string, comptes:Array}`                                                       |
|     <a name="cas-api-compte-liste-02"></a> [API-COMPTE-LISTE-02](../../tests_integration/api/banque/comptes-liste.spec.js#L27) | `GET /api/banque/comptes`           | Intégration API (erreur simulée)    | API comptes    | 500 si lecture DB échoue (mock execute)                 | Spy `mysql_pool.execute` throw “db down”                                                       | Status 500; `success:false`; message contient “db down”                                                                |

### Tests end-to-end

|                   ID | Suite / Fichier (logique)           | Type                                | Cible          | Cas de test (intitulé)                                  | Préconditions / Entrées                                                                        | Résultat attendu                                                                                                       |
| -------------------: | ----------------------------------- | ----------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|                <a name="cas-ui-01"></a> [UI-01](../../tests_fonctionnels/cypress/e2e/banque_emf_fonctionnalites.cy.js#L12) | Cypress – BanqueEMF (batterie 1)    | Fonctionnel UI (E2E)                | Page d’accueil | Vérification du contenu initial de la page              | `cy.visit('/')`                                                                                | Logo présent + alt match “logo de la banque”; table comptes visible + 6 lignes; bouton Refresh visible texte “Refresh” |
|                <a name="cas-ui-02"></a> [UI-02](../../tests_fonctionnels/cypress/e2e/banque_emf_fonctionnalites.cy.js#L40) | Cypress – BanqueEMF (batterie 1)    | Fonctionnel UI (E2E)                | UI comptes     | Chargement des comptes via bouton “Refresh”             | Cliquer `#idBtnActionRefreshComptes`                                                           | Table visible, tbody tr > 1                                                                                            |
|                <a name="cas-ui-03"></a> [UI-03](../../tests_fonctionnels/cypress/e2e/banque_emf_fonctionnalites.cy.js#L58) | Cypress – BanqueEMF (batterie 1)    | Fonctionnel UI (E2E)                | UI clients     | Création d’un nouveau client via UI                     | Saisir nom/prénom aléatoires, cliquer “Créer client”, puis “Refresh liste clients”             | Le client apparaît dans la combobox `#idListeClients` (option contient “Prenom NOM”)                                   |

### Tests de performance

|                   ID | Suite / Fichier (logique)           | Type                                | Cible          | Cas de test (intitulé)                                  | Préconditions / Entrées                                                                        | Résultat attendu                                                                                                       |
| -------------------: | ----------------------------------- | ----------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
|           <a name="cas-ui-perf-01"></a> [UI-PERF-01](../../tests_fonctionnels/cypress/e2e/banque_emf_performance.cy.js#L11) | Cypress – BanqueEMF (perf)          | Fonctionnel UI + perf               | UI comptes     | Refresh des comptes en < 800 ms (critère UI)            | Marque perf start/end, clique Refresh, attend tbody tr > 1                                     | Mesure `performance` : durée < 800 ms                                                                                   |
|         <a name="cas-perf-load-01"></a> [PERF-LOAD-01](../../tests_performance/k6-load.js) | k6 `GET /api/banque/comptes`        | Charge / performance                | API comptes    | Test de charge : p95 < 250 ms                         | Rampes 3 s→10, 10 s→500, 10 s→10, 3 s→0 VU ; pause de 1 s par itération                                                                | Seuils : erreurs HTTP < 0,5 % et p95 < 250 ms ; checks : statut 200 et durée < 250 ms                                             |

**Lecture du scénario k6 actuel** : les quatre étapes sont des rampes de 3 s vers 10 utilisateurs virtuels (VU), 10 s vers 500, 10 s vers 10 et 3 s vers 0, soit 26 s de scénario, hors éventuel délai de fin des itérations. Chaque itération effectue un GET puis une pause de 1 s. Les seuils bloquants portent sur `http_req_failed < 0,5 %` et `p(95)` de `http_req_duration < 250 ms`. Les checks vérifient le statut HTTP 200 et la durée de chaque réponse (< 250 ms), mais aucun seuil sur le taux de réussite des checks n'est configuré. Le seuil p95 n'exige donc pas que toutes les requêtes soient sous 250 ms.

**Réserve sur `UI-PERF-01`** : le test mesure l'intervalle entre deux marques `performance`, autour du clic et des vérifications du tableau. La condition « plus d'une ligne dans le tableau » peut déjà être satisfaite avant le rafraîchissement ; aucune attente explicite de la nouvelle réponse HTTP et de son rendu n'est prévue. Le résultat est un indicateur pédagogique, pas une preuve de chargement complet de nouvelles données en moins de 800 ms. Cette réserve décrit le test existant, sans le modifier.

## 7. Cadre du test

### 7.1 Conditions de test

Selon la suite exécutée, les éléments suivants doivent être présents :

- Docker pour les tests nécessitant MySQL ; phpMyAdmin est facultatif
- Node.js
- k6 pour les tests de charge
- Données de test fournies avec le projet

### 7.2 Classification des défauts

Les défauts constatés seront classés selon leur gravité d'après l'échelle suivante :

| No                                  | Catégorie de défauts | Description                                                                                                                                                                  |
| ----------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <span style="color:green">0 </span> | Sans erreur          | Irréprochable et conforme aux exigences                                                                                                                                      |
| 1                                   | Défaut insignifiant  | Utilisation possible et utilité avérée ; aucun défaut ne devrait toutefois survenir                                                                                          |
| 2                                   | Défaut léger         | Utilisation possible ; l’utilité n’est que légèrement réduite                                                                                                                |
| 3                                   | Défaut grave         | Utilisation encore possible ; l’utilité est très limitée                                                                                                                     |
| <span style="color:red">4 </span>   | Défaut critique      | Inutilisable ; les fonctionnalités principales ne sont pas assurées ; impossibilité d’assumer la responsabilité de la mise en service (par ex. pour des raisons de sécurité) |

## 8. Clôture des tests

### 8.1 Critères de sortie

- Chaque critère d'acceptation du périmètre validé est relié à des cas identifiés, implémentés, exécutés et réussis ; les cas seulement décrits ou non exécutés sont signalés séparément.
- Aucun défaut grave (3) ou critique (4) ne reste ouvert pour une validation sans réserve. Toute décision de livrer malgré un risque résiduel exige une acceptation explicite et motivée du responsable de validation.
- Les avertissements de conformité ont été examinés ; les usages justifiés de `let`/`var` sont distingués des usages inappropriés.
- Le protocole consigne la version applicative, le commit, les versions des composants, les données initiales, les résultats et leurs preuves. Les limites de mesure et les contrôles hors CI sont explicités.

### 8.2 Suivi et métriques

- Nombre de cas prévus, implémentés, exécutés, réussis, échoués et non exécutés
- Taux de réussite calculé sur les cas exécutés et traçabilité des critères couverts
- Défauts ouverts par gravité et risques résiduels acceptés ou bloquants

### 8.3 Livrables finaux

- Rapports de test des différents systèmes
- Protocole de tests selon modèle
