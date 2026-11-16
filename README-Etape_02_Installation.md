<h1>Module 450<br>Application Banque EMF avec TU, TF, TC et TP</h1>

## Installation et configuration de votre poste de travail

### Extensions VSC

Extensions VSC qui vous faciliterons la vie, garantirons le respect de certains standards et présenterons mieux ces informations à l'écran :

- [Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [indent-rainbow](https://marketplace.visualstudio.com/items?itemName=oderwat.indent-rainbow)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Markdown All in One](https://marketplace.visualstudio.com/items?itemName=yzhang.markdown-all-in-one)
- [markdownlint](https://marketplace.visualstudio.com/items?itemName=DavidAnson.vscode-markdownlint)
- [docker](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-docker)

### Outil N°1 - Docker Desktop

Déjà installé durant le module 165 et l'utilisation de MongoDB.

### Outil N°2 - Chrome

Ce navigateur est nécessaire pour le débogage de l'application.

### Outil N°3 - NodeJS

**Node.js** est un **environnement d'exécution JavaScript côté serveur** basé sur le moteur V8 de Chrome, permettant d'exécuter du code JavaScript hors du navigateur. Il est souvent utilisé pour créer des **backends web** grâce à son architecture **asynchrone et événementielle**, qui le rend particulièrement performant pour gérer des requêtes simultanées. Avec des frameworks comme **Express.js**, Node.js permet de créer des API REST, des applications en temps réel et des serveurs web performants et évolutifs.

#### Windows

- Téléchargez et installez la version de Node.js indiquée dans [`.nvmrc`](.nvmrc) (actuellement **26.13.1**) depuis l'[archive officielle](https://nodejs.org/en/download/archive/v26.13.1), avec l'installateur Windows `.msi`.\
  ⚠️ Fermez absolument toutes les applications ouvertes !
- Lors de l'installation de NodeJS veillez à **Cocher l'option "Automatically install the necessary tools."** Cette option fera qu'un script sera lancé automatiquement à la fin de l'installation de NodeJS. Il **peut prendre pas mal de temps, il faut le laisser finir proprement**.
- Pour terminer, dans une console, lancez la commande suivante pour installer nodemon (une version de NodeJS qui redémarrera tout automatiquement à chaque fois qu'un fichier est modifié, très utile en mode développement) :

    ```bash
    npm install nodemon -g
    ```

- Pour vérifier que tout fonctionne, dans une console, lancez la commande suivante `node` qui doit démarrer NodeJS. Faites un double CTRL+C pour en sortir. Faites de même avec la commande `nodemon`.

#### Sur MacOS

1. Télécharger et installer la version de Node.js indiquée dans [`.nvmrc`](.nvmrc) (actuellement **26.13.1**) depuis l'[archive officielle](https://nodejs.org/en/download/archive/v26.13.1), avec l'installateur macOS `.pkg`.
2. sudo npm install -g nodemon

## Tester que tout fonctionne correctement

Une fois que l'installation de l'environnement de développement et des outils nécessaires est terminée, il est essentiel de vérifier que l'application Web client-serveur fonctionne correctement. Cette phase de test permet de s'assurer que tous les composants sont bien installés et opérationnels avant de poursuivre le développement.

- Lancer la partie serveur et vérifier l'affichage du message de confirmation.
- Lancer la partie client et afficher l'interface utilisateur.
- Saisir des données dans l'application et vérifier leur enregistrement dans la BD.
- Vérifier les opérations CRUD : création, lecture, mise à jour et suppression.

Sur la console, vous devriez voir ceci si le démarrage de la partie serveur s'est effectué sans problèmes :

```text
=================================================================
Application '450_AppBanque_avec_TU_TF_TC_TP'...
=================================================================
Début du chargement des 'loaders'...
[express]
   Loading...
   => Ready to serve static files from [src/public]...
   => Successfully loaded and configured express !
[MySQL]
   Création du pool de connections à la BD MySQL...
   => Pool créé, connecté avec succès à la BD MySQL !
Chargement des 'loaders' terminé !
-----------------------------------------------------------------
Serveur démarré et à l'écoute sur le port N°3000
=================================================================

SERVER IS NOW SUCCESSFULLY RUNNING...
```

### Outil N°4 - k6

**K6** est un outil open-source de **test de performance** utilisé pour mesurer la capacité et la stabilité d’une application (API, site web, microservices, etc.) sous charge.

#### Windows

Au point précédent lors de l'installation de Node.js, chocolatey a du être également installé. Vous pouvez donc l'utiliser pour installer k6.

`choco install k6`

#### MacOS

`brew install k6`

#### Linux

`sudo apt install k6`

## Retour à la consigne principale

Vous avez terminé les étapes d'installation ci-dessus et tout fonctionne correctement ? Alors [Passez donc à la partie lecture, observation, découverte, investigation et compréhension](/README-Etape_02_Lecture_et_observation.md) qui se terminera avec le questionnaire.
