<h1>Module 450<br>Application Banque EMF avec TU, TI, TF, TC et TP</h1>

Application `Banque EMF` avec :

- **TU** - tests unitaires => **CI :** ![Tests unitaires](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/workflows/tests_unitaires.yml/badge.svg)
- **TI** - tests d'intégration => **CI :** ![Tests intégration](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/workflows/tests_integration.yml/badge.svg)
- **TF** - Tests end to end (fonctionnels) => **CI :** ![Tests end to end (fonctionnels)](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/workflows/tests_fonctionnels.yml/badge.svg)
- **TC** - tests de conformité => **CI :** ![Tests conformite](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/workflows/tests_conformite.yml/badge.svg)
- **TP** - Tests de Performance

<h2>Table des matières</h2>

- [1. Vue de l'application fournie `Banque EMF`](#1-vue-de-lapplication-fournie-banque-emf)
- [2. Fonctionnalités de l'application](#2-fonctionnalités-de-lapplication)
- [3. Démarrage et installation](#3-démarrage-et-installation)
- [4. Schéma de la BD](#4-schéma-de-la-bd)
- [5. Opérations métier, API disponibles et leur documentation](#5-opérations-métier-api-disponibles-et-leur-documentation)
  - [5.1. Opérations métier et API disponibles](#51-opérations-métier-et-api-disponibles)
  - [5.2. Documentation Swagger des APIs](#52-documentation-swagger-des-apis)
- [6. Automatismes GitHub de CI](#6-automatismes-github-de-ci)
- [7. Travail à réaliser](#7-travail-à-réaliser)

## 1. Vue de l'application fournie `Banque EMF`

Un projet 100% fonctionnel `Banque EMF` vous est livré ici :
![bank-emf.png](res/bank-emf.png)
L'application est fournie avec une documentation Swagger qui est automatiquement et dynamiquement mise à jour d'après les commentaires swaggerdoc dans l'implémentation de ces APIs RESTful :
![swagger-docs.png](res/swagger-docs.png)

## 2. Fonctionnalités de l'application

Il s'agit d'une application permettant au collaborateur travaillant à l'un ou l'autre des guichets de la banque `BanqueEMF` de :

1. 👥 voir rapidement les différents comptes des clients de la banque
2. 📈 pour un compte client spécifique, de pouvoir visualiser l'ensemble des opérations bancaires qui ont eu lieu sur le compte depuis sa création
3. 🔒 de fermer un compte client spécifique qui ne le serait pas
4. 💵 de verser de l'argent sur le compte spécifique d'un client qui viendrait le déposer au guichet
5. 💵 de retirer de l'argent sur le compte spécifique d'un client qui le récupèrerait au guichet
6. 🔁 de transférer un certain montant d'un compte client à un autre compte client, les comptes source et destination devant être différents, et le montant transféré devant être disponible
7. 🧑‍💼 De créer un nouveau client
8. 🏦 De créer un nouveau compte (l'IBAN ne doit pas déjà exister) pour un client existant

## 3. Démarrage et installation

[Instructions détaillées pour l'installation](README-Etape_02_Installation.md)

>[!CAUTION]
>
>⚠️ Si vous avez des soucis pour la faire fonctionner, pensez à vérifier ce qui suit et à charger les données dans la base de données MySQL si vous ne l'avez pas encore fait (voir [Schéma de la BD](#4-schéma-de-la-bd)).

Pour rappel, pour démarrer cette application il vous faudra :

- Dans le terminal, vérifiez que c'est bien la version 22 de NodeJS (au moins) qui est installée pour ce projet avec la commande `node -v`.  
  Si c'est une version genre v16.20.2 qui s'affiche, lancez la commande `nvm install 22`, puis à nouveau `node -v` (ou tout simplement `nvm install node` pour la dernière version).
- Faites ensuite un `npm ci`  ou `npm update` pour que les modules NodeJS nécessaires soient téléchargés et/ou mis à jour (seulement la première fois)
- Lancez Docker Desktop
- Choisissez l'un des fichiers `docker-compose` suivants selon votre scénario (clic droit sur le fichier puis `compose-up`):
  - `docker-compose.dev_node_local.yml` : uniquement MySQL + phpMyAdmin dans Docker, NodeJS reste lancé en local (exécution classique actuelle).
  - `docker-compose.dev_node_docker.yml` : MySQL, phpMyAdmin **et** NodeJS (frontend + backend) tournent dans Docker. Démarrez-le avec `docker compose -f docker-compose.dev_node_docker.yml up --build`.
  - `docker-compose.tests.yml` : MySQL (avec db de test) + phpMyAdmin dans Docker, NodeJS reste lancé en local.
- Si NodeJS doit tourner en local, lancez-le avec `npm start`

> [!TIP]
> En mode `docker`, le service Node expose le port applicatif `3000` et le port de debug `9229`. Il suffit donc d'attacher VS Code sur `localhost:9229` (configuration "Node: Attach") pour déboguer le backend, et d'utiliser comme avant la configuration Chrome du fichier `.vscode/launch.json` pour déboguer le frontend.

## 4. Schéma de la BD

La base de données actuelle est très simple :

![schema-bd.png](res/schema-bd.png)

> [!NOTE]
>
> Son script vous est fourni directement ici ([/mysql/banque.sql](/mysql/banque.sql)) afin de pouvoir manuellement le charger dans MySQL [via l'interface phpmyadmin](http://localhost:8080), ce qui n'est cependant jamais nécessaire, sauf si vous l'avez cassée...
>
> En effet, lorsque le container mySQL démarre dans `docker`, la base de données est automatiquement recrée si elle n'existe pas déjà. Ce script SQL y est automatiquement exécuté lors de son démarrage et veille à ne créer les tables et les charger de données que si nécessaire.

## 5. Opérations métier, API disponibles et leur documentation

### 5.1. Opérations métier et API disponibles

Cette application fournit les **11 opérations métier** ci-dessous, chacune étant soutenue par une API RESTful spécifique.

Ces API fournissent directement la fonctionnalité métier souhaitée par le client HTML/CSS/JS et leur URL relative est à chaque fois mentionnée entre parenthèses.

Opérations métier **"Clients"** de la banque :

1) **Créer** un nouveau client ([/api/banque/client/creer](/src/server/api/routes/banque.js))
2) **Lister** les clients ([/api/banque/clients](/src/server/api/routes/banque.js))

Opérations métier **"Comptes"** des clients de la banque :

3) **Créer** un nouveau compte IBAN ([/api/banque/compte/creer](src/server/api/routes/banque.js))
4) **Fermer** un compte IBAN ([/api/banque/compte/fermer](src/server/api/routes/banque.js))
5) **Détails et mouvements** d'un compte IBAN ([/api/banque/compte/:iban](src/server/api/routes/banque.js))
6) **Retrait** d'un montant d'un compte IBAN ([/api/banque/compte/retirer](src/server/api/routes/banque.js))
7) **Versement** d'un montant sur un compte IBAN ([/api/banque/compte/verser](src/server/api/routes/banque.js))
8) **Virement** d'un compte IBAN à un autre ([/api/banque/compte/virement](src/server/api/routes/banque.js))
9) **Lister** tous les comptes ([/api/banque/comptes](src/server/api/routes/banque.js))

### 5.2. Documentation Swagger des APIs

Vous trouverez sous [http://localhost:3000/api/docs/](http://localhost:3000/api/docs/) la documentation Swagger de ces APIs RESTful.

Cette page vous permettra aussi de directement tester ces APIs.

## 6. Automatismes GitHub de CI

Des automatismes GitHub de CI ont été ajoutés dans ce projet afin :

- d'exécuter automatiquement l'ensemble des tests d'intégration lorsqu'un nouveau commit/push est fait sur la branche `main` (Voir [.github/workflows/tests_integration.yml](.github/workflows/tests_integration.yml))
- d'exécuter automatiquement l'ensemble des tests end to end (fonctionnels) lorsqu'un nouveau commit/push est fait sur la branche `main` (Voir [.github/workflows/tests_fonctionnels.yml](.github/workflows/tests_fonctionnels.yml))
- d'exécuter automatiquement l'ensemble des tests de conformité lorsqu'un nouveau commit/push est fait sur la branche `main` (Voir [.github/workflows/tests_conformite.yml](.github/workflows/tests_conformite.yml))

## 7. Travail à réaliser

Dans les fichiers suivants, vous trouverez les marches à suivre pour ajouter les différents types de tests.

- **TU** - tests unitaires (voir [TODO - Ajouter les TU.md](TODO%20-%20Ajouter%20les%20TU.md))
- **TI** - tests d'intégration (voir [TODO - Ajouter les TI.md](TODO%20-%20Ajouter%20les%20TI.md))
- **TF** - Tests end to end (fonctionnels) (voir [TODO - Ajouter les TF.md](TODO%20-%20Ajouter%20les%20TF.md))
- **TC** - tests de conformité (voir [TODO - Ajouter les TC.md](TODO%20-%20Ajouter%20les%20TC.md))
- **TP** - Tests de Performance (voir [TODO - Ajouter les TP.md](TODO%20-%20Ajouter%20les%20TP.md))

Ceci afin de rendre votre application/projet **la plus robuste et professionnelle possible**.
