<h1>Module 450<br>Application Banque EMF avec TU, TF, TC et TP</h1>

## Objectifs

- Comprendre ce qui est contenu dans cette base de projet personnel
- Visualiser et **comprendre l'utilisation réelle de ces technologies dans la pratique**

## Technologies utilisées - Vue simplifiée de l'architecture en oeuvre dans ce projet

**Client :** HTML, CSS, Javascript, AJAX  
**Serveur :** NodeJS, MySQL, RESTFull API

```mermaid
flowchart LR

    subgraph Client["<b>Client Banque EMF</b>"]
        user((("👱‍♂️<br>Utilisateur")))
        chrome["<b>Navigateur web</b><br>Chrome<br>"]
    end

    subgraph Serveur["<b>Serveur Banque EMF</b>"]
        api[/api clients<br/>api comptes/]
        MySQL[(MySQL)]
        webserver{{Serveur web}}
    end

    user-. utilise .-> chrome

    webserver-->api
    api-->MySQL

    chrome--http GET/POST/PUT/DELETE-->webserver
    webserver-. JSON .->chrome   
```

## Ihm de la partie client

Un projet 100% fonctionnel `Banque EMF` vous est livré ici :
![bank-emf.png](/res/bank-emf.png)

L'application est fournie avec une documentation Swagger qui est automatiquement et dynamiquement mise à jour d'après les commentaires swaggerdoc dans l'implémentation de ces APIs RESTful :
![swagger-docs.png](/res/swagger-docs.png)

## Montrer aux apprentis / Pense-bête

Le prof va vous montrer :

- montrer démarrage "docker compose up" via le yml du projet (doit être sélectionné pour obtenir le sous-menu)
- montrer les pièces du puzzle qui apparaissent dans Docker, aller dans phpmyadmin des deux BD
- montrer le contenu de la BD
- démarrer le serveur et montrer comment
- démarrer le client et montrer comment
- les fonctionnalités de l'application
- les échanges JSON en montrant ce qui circule entre le client et le serveur (montrer la console de développement Chrome => onglet réseau) lors des appels de web-services
- montrer que c'est du 1:1, que chaque action côté client ("bouton") a son pendant logiciel direct côté client (méthode javascript appelée par l'action), méthode qui appelle une méthode spécifique côté serveur, le web-service correspondant, pour faire exactement cette tâche-là. Montrer l'exemple simple de "liste des comptes" sur toute la chaîne. Inutile de trop rentrer dans les détails, l'investigation est ensuite une de leur tâches.
