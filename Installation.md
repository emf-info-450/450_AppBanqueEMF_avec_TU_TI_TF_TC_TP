# Installation et configuration de votre poste de travail

## Extensions VS Code

Extensions VS Code qui vous faciliteront la vie, garantiront le respect de certains standards et présenteront mieux ces informations à l'écran :

- [Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [indent-rainbow](https://marketplace.visualstudio.com/items?itemName=oderwat.indent-rainbow)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Markdown All in One](https://marketplace.visualstudio.com/items?itemName=yzhang.markdown-all-in-one)
- [markdownlint](https://marketplace.visualstudio.com/items?itemName=DavidAnson.vscode-markdownlint)

## Outil n°1 - Docker Desktop

Déjà installé durant le module 165 et l'utilisation de MongoDB.

## Outil n°2 - Chrome

Ce navigateur est nécessaire pour le débogage de l'application.

## Outil n°3 - NodeJS

**Node.js** est un **environnement d'exécution JavaScript côté serveur** basé sur le moteur V8 de Chrome, permettant d'exécuter du code JavaScript hors du navigateur. Il est souvent utilisé pour créer des **backends web** grâce à son architecture **asynchrone et événementielle**, qui le rend particulièrement performant pour gérer des requêtes simultanées. Avec des frameworks comme **Express.js**, Node.js permet de créer des API REST, des applications en temps réel et des serveurs web performants et évolutifs.

### Windows

- Sur le site de [https://nodejs.org](https://nodejs.org), téléchargez [node-v20.16.0-x64.msi](https://nodejs.org/dist/v20.16.0/node-v20.16.0-x64.msi) ou une version plus récente.
- Fermez absolument toutes les applications ouvertes !
- Installez NodeJS en veillant à **cocher l'option "Automatically install the necessary tools."**
- Cette option fera qu'**un script sera lancé automatiquement à la fin de l'installation de NodeJS**. Il peut prendre pas mal de temps, **il faut le laisser finir proprement !**
- Pour terminer, dans une console, lancez la commande suivante pour installer nodemon (une version de NodeJS qui redémarrera tout automatiquement à chaque fois qu'un fichier est modifié, très utile en mode développement) :

    ```bash
    npm install nodemon -g
    ```

- Pour vérifier que tout fonctionne, dans une console, lancez la commande suivante `node` qui doit démarrer NodeJS. Faites un double CTRL+C pour en sortir. Faites de même avec la commande `nodemon`.

### Sur macOS

1. Télécharger et installer la dernière version de NodeJS (<https://nodejs.org/en/download>)
2. `sudo npm install -g nodemon`
