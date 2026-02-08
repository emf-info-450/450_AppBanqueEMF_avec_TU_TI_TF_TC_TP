<h1>Module 450<br>Application Banque EMF avec TU, TF, TC et TP</h1>

# Questionnaire de compréhension

## Objectifs et démarche

Vous permettre de vous lancer dans votre propre projet simple, mettant en oeuvre cette infrastructure NodeJS, MongoDB et Redis dont vous aurez compris les principales pièces de puzzle en oeuvre.

Vous pourrez ainsi ensuite adapter certaines parties déjà fournies et en rajouter d'autres pour parvenir à réaliser votre propre projet personnel.

> [!IMPORTANT]  
> **Ne vous leurrez pas :** dès qu'un projet dépasse un certain niveau de complexité, tout avoir en tête n'est plus possible ! Même votre serviteur n'y arrive pas ;-)  
>
> Lorsqu'on code, les coquilles et les bugs sont inévitables. Mais lorsqu'on a compris la structure, les responsabilités de chaque partie, ..., il vous sera beaucoup plus aisé de rapidement circonscrire le problème rencontré, de le débusquer et de continuer à avancer.

Lorsque vous réussirez à répondre aux questions ci-dessous, **une compréhension globale suffisante sera-là**. Cette compréhension globale (mais pas nécessairement de détail) vous permettra ensuite de vous lancer dans votre propre projet simple, sans vous perdre en route.

> [!IMPORTANT]  
> Prenez donc le temps de répondre à ces questions **avec la ferme volonté de comprendre, d'investiguer, de rechercher `par vous-même`.**

Si vous êtes bloqué sur une question, passez à la suivante et revenez ensuite dessus une fois la fin de la liste atteinte. Et **notez vos questions !!!**

## Questionnaire

### A) Questions "configuration"

1) Que faut-il décommenter afin que chaque (re)démarrage de MongoDB ne parte pas d'une BD vide mais conserve les données de la fois précédente ?

        Votre réponse ici

2) Dans quel fichier se trouve la configuration des N° de port souhaités pour notre instance Redis et pour notre serveur NodeJS ?

        Votre réponse ici

### B) Questions "démarrage"

1) Si on regarde le code du fichier principal [app.js](/src/app.js), on trouve la ligne  

    ```javascript
    await loader(app);
    ````  

    C'est quoi ces `await` et ces `async` qu'on trouve à divers endroits !?!?  
    - Une idée de à quoi ça pourrait servir ?  
    - Ça fait quoi, ça sert à quoi ??
  
    Aidez-vous d'internet pour tenter d'y répondre.
    > [!IMPORTANT]
    > Cette question est probablement la plus complexe à traiter/comprendre ! Ne vous inquiétez pas si vous avez l'impression de ne pas comprendre !  
    >
    > Bien que sa compréhension soit absolument nécessaire pour ensuite pouvoir utiliser ce projet, ne vous bloquez pas dessus et passez aux autres questions. Vous reviendrez à nouveau la traiter en dernier.

        Votre réponse ici

2) Quel est le "loader" principal qui se charge ensuite de charger tout ce qui doit l'être pour cette application ?  
Quel intérêt d'avoir ce fichier plutôt que de "faire ce qui doit être fait" directement dans `app.js` ?

        Votre réponse ici

1) Dans quel ordre sont démarrés les modules Express(NodeJS) et MySQL ? Où trouve-t-on cette information ?

        Votre réponse ici

2) Est-ce que cet ordre de démarrage pourrait être différent ? Qu'aurait-on le droit de faire ? Que ne pourrait-on pas faire ?

        Votre réponse ici

### C) Questions "données et modèle de données"

1) Où trouve-t-on le nom **réellement utilisé** par l'application pour se connecter à la BD, et donc, le nom qu'il faut impérativement donner à cette BD pour que l'application fonctionne ?

        Votre réponse ici

### D) Questions "routes d'accès"

1) Si dans un navigateur on saisit l'url <http://localhost:3000/api/banque/clients> et qu'on presse ensuite la touche `[ENTREE]` on fera une requête http **GET**. Du coup, c'est notre méthode [clients-liste.js](/src/server/api/controllers/banque/clients-liste.js) qui va être appelée. Par quel miracle ? Où est-ce que cela est défini ??

        Votre réponse ici

2) Cet appel <http://localhost:3000/api/banque/compte/CH00_4000_1> d'API va retourner le détail des mouvements effectués sur le compte ayant comme IBAN `CH00_4000_1`.  
   Qu'elle est la méthode qui sera appelée côté serveur ? Où est-ce que cela est défini ? Et comment la méthode récupère-t-elle cette information qui lui est transmise ?

        Votre réponse ici

3) Revenons à la question N°1 et reprenons la méthode permettant d'obtenir la liste des clients de la banque [http://localhost:3000/api/banque`/comptes`](http://localhost:3000/api/banque/comptes).  

    Par observation, on voit que la ligne N°7 de [/src/server/api/routes/banque.js](/src/server/api/routes/banque.js) définit l'url **de manière relative et non de manière absolue**, c'est-à-dire **là où on se trouve** + `/comptes` pour atteindre la méthode `comptesListe`.  

    **On verra que c'est malin, car ça permet ensuite de "déplacer" et raccrocher ailleurs ces apis sans difficulté.**  

    Toujours par observation, on voit que c'est [/src/server/api/routes/index.js](/src/server/api/routes/index.js) qui définit plus précisément l'url de ces apis à sa ligne N°15 avec  

    ```javascript
    router.use('/banque', routerBanque);
    ```  

    Ce routeur "accrochera" les api de la banque à `/banque`.  
    Donc il faudra écrire `/banque` + `/comptes` pour atteindre la méthode.  

    Du coup, arrive la question : où est-ce que l'on définit que l'ensemble des apis doivent être rattachées sous `/api` ? Car pour atteindre la méthode, il faut saisir [http://localhost:3000`/api/banque/comptes`](http://localhost:3000/api/banque/comptes) pour que cela fonctionne ??

        .
        .
        Votre réponse ici
        .
        .

### E) Questions "api"

1) Comment font ces apis pour retourner l'un ou l'autre des [codes standards http](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status) comme 200/OK, 401/Unauthorized, 404/Not Found, 500/Internal Server Error, ... ???

        Votre réponse ici

2) Que l'appel ait réussi ou non, du JSON est retourné au client par chacune de nos apis. Cette application a fait un choix fonctionnel et certains champs sont systématiquement présents dans le JSON retourné. Quels sont ces champs ? Quelle utilité peuvent-ils bien avoir pour le client ?

        Votre réponse ici

### F) Questions "Application cliente"

1) Lorsqu'on presse le bouton `Refresh` de la page principale, qu'elle méthode javascript sera appelée et pourquoi ?

        Votre réponse ici

2) Toujours lorsqu'on presse le bouton `Refresh` de la page principale, comment appelle-t-on notre api côté serveur et quel bout de code sera exécuté lorsque la réponse JSON du serveur sera enfin revenue pour cet appel ?

        Votre réponse ici

3) Toujours lorsqu'on presse le bouton `Refresh` de la page principale, quel bout de code sera exécuté si l'appel de l'API échoue, qu'une erreur http est retournée ? Quel code sera exécuté ?

        Votre réponse ici

4) Cet appel `webservice_request_liste_comptes()` est-ce un appel blocant ? Comment le vérifier, comment le voir ?

        Votre réponse ici

## Retour à la consigne principale

Pour [retourner à la consigne principale](/README.md).
