<h1>Module 450<br>Application Banque EMF avec TU, TF, TC et TP</h1>

## Objectifs

- L'apprenti découvre petit à petit les différentes pièces du puzzle en oeuvre dans ce projet de référence.
- Il comprend ou note ses questions éventuelles.

## Installation des outils nécessaires

Avant toute chose, il vous faut configurer votre poste afin que celui-ci ait tous les outils nécessaires pour faire fonctionner ce projet complet.

[Configuration de votre poste de travail](/README-Etape_02_Installation.md)

## Technologies utilisées

### Vue simplifiée de l'architecture en oeuvre dans ce projet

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

### Vue détaillée de l'architecture en oeuvre dans ce projet

Le schéma ci-dessous montre l'ensemble des pièces de puzzle mis en oeuvre par ce projet technique, de manière détaillée et précise.

On y voit notamment deux parties distinctes :

- **une partie client** composée de :
  - un **navigateur web Chrome** (ça pourrait être n'importe quel navigateur comme Safari, mais pour déboguer VSC sait piloter Chrome pas par pas) qui va se connecter à l'adresse [http://localhost:3000/](http://localhost:3000/) afin d'obtenir ce qu'il faut afficher et l'exécuter
- **une partie serveur** tournant sous Docker et composée de :
  - un serveur MySQL (sur le port localhost:3306)
  - un serveur phpmyadmin (sur le port localhost:8080)
  - un serveur NodeJS (sur le port localhost:3000) (qui dans notre cas tournera dans VSC tant qu'on sera en mode développement) et permettant de servir :
    - les **pages web statiques de l'application**, affichées par le navigateur de l'utilisateur (le contenu sous /public)
    - les **APIs de l'application**, utilisées par la partie JS de l'application dans le navigateur, lorsque l'utilisateur presse l'un ou l'autre bouton pour exécuter une action (le contenu sous /server)

En particulier, on y voit les URL précis qui sont mis à disposition par les parties serveur ainsi qu'en couleurs les parties de même nature, comme :

- en vert les parties statiques téléchargées puis exécutées par le navigateur
- en jaune les API disponibles, appelées par le navigateur suivant les actions réalisées
- en rouge les serveurs tournant dans Docker
- en rose notre base de données MySQL qui se nomme `db_banque_emf`

Prenez le temps de bien l'observer et **notez vos questions éventuelles** pour la phase de mise en commun.

```mermaid
flowchart TB
    classDef StyleDataDB fill:#f9f
    classDef StyleServer fill:#f66
    classDef StyleApi fill:#ff9
    classDef StyleStatic fill:#9f9
    subgraph Windows["<b>Windows</b>"]
        subgraph Docker["<b>Docker</b>"]
                mysqldbsrv["Serveur <b>mysql_db</b><br>[http://localhost:3306]"]:::StyleServer
                mysqldb[("<b>DB</b><br>[db_banque_emf]")]:::StyleDataDB
                apis-->mysqldbsrv
                mysqldbsrv-->mysqldb
                subgraph NodeJs["Serveur web <b>NodeJs</b>"]
                    direction TB
                    subgraph apis["<b>APIs</b> dans /server"]
                        direction LR

                        subgraph apisClient["<b>API Client</b> [http://localhost:3000/api/client]"]
                            r3["/creer"]:::StyleApi
                        end

                        subgraph apisClients["<b>API Clients</b> [http://localhost:3000/api]"]
                            r2["/clients"]:::StyleApi
                        end

                        subgraph apisCompte["<b>API Compte</b> [http://localhost:3000/api/compte]"]
                            direction TB
                            r4["/:iban"]:::StyleApi
                            r5["/creer"]:::StyleApi
                            r6["/verser"]:::StyleApi
                            r7["/retirer"]:::StyleApi
                            r8["/virement"]:::StyleApi
                            r9["/fermer"]:::StyleApi
                        end

                        subgraph apisComptes["<b>API Comptes</b> [http://localhost:3000/api]"]
                            direction TB
                            r1["/comptes"]:::StyleApi
                        end
                    end
                    subgraph Pages["<b>Pages web</b> de /public [http://localhost:3000/]"]
                        direction LR
                        HTML:::StyleStatic
                        CSS:::StyleStatic
                        JS:::StyleStatic
                    end
                    HTML<-->JS
                    HTML<-->CSS
                    JS<-->CSS
                end
        end
        subgraph Client["<b>Client</b>"]
            chrome["<b>Navigateur web</b><br>Chrome<br>[http://localhost:3000/]"]
            chrome --> Pages
            chrome --> apis
        end
        user((("👱‍♂️<br>Utilisateur")))
        user-->chrome
    end
```

### Zones du projet - que trouve-t-on où

Ci-dessous les différentes "zones" du projet VSC vous sont brièvement expliquées, par nature, afin de comprendre **ce qu'on trouve où ?** dans ce projet VSC.

#### Documentation du projet

Le fichiers ci-dessous contiennent ce que vous voyez en ce moment. Les consignes, les images pour ces consignes, ...

```text
 |-README.md
 |-README-Etape_01_Demonstration.md
 |-README-Etape_02_Installation.md
 |-README-Etape_02_Lecture_et_observation.md        <= que vous lisez en ce moment...
 |-README-Etape_03_Questionnaire_comprehension.md
 |...
 |-res
 | |...                                             <= images et autres dans ces consignes
 | |...
 |...
```

#### Les fichiers pour Docker

Le fichiers ci-dessous contiennent les informations pour constituer les images Docker souhaitées et les lier entre-elles dans le cadre d'un projet unique.

VSC saura les exploiter et vous permettre de démarrer/arrêter d'un clic l'ensemble de cette infrastructure Dockerisée (clic-droit sur `docker-compose.yml` et choisir `Compose Up` ou `Compose Down` pour démarrer ou arrêter la machinerie).

```text
 |-docker-compose.dev_node_docker.yml
 |-docker-compose.dev_node_local.yml
 |-docker-compose.tests.yml
 |-Dockerfile
 |-.dockerignore
```

#### Les modules pour NodeJS

C'est comme des librairies pour Java, mais là c'est pour NodeJS.

Lorsqu'on a besoin de fonctionnalités qui ne sont pas fournies par défaut par NodeJS, il nous faut une librairie qui fait cela. Et elles se retrouveront toutes à cet endroit, sous le dossier `node_modules`.

```text
 |-package-lock.json
 |-package.json
 |-node_modules
 | |...
 | |... ==> ⚠️ 377 dossiers/modules !!!
 | |...
```

Dans notre cas, on en utilise plusieurs, comme par exemple :

- `mysql2` pour pouvoir discuter/interroger/travailler avec une BD MySQL
- `body-parser` pour plus facilement extraire et travailler avec le JSON reçu du client
- ...et bien d'autres encore...

À noter encore que ces modules ont eux-mêmes besoin de certains autres modules pour fonctionner (on ne réinvente pas la roue à chaque fois), si bien que lorsqu'on ajoute un module (par exemple mysql2 avec la commande `npm install mysql2`), c'est en fait une ribambelle d'autres modules nécessaires/liés seront installés (377 petits modules au total dans ce projet).

#### Les fichiers 'cachés' de configuration

Le fichiers ci-dessous contiennent de la configuration pour VSC ou pour l'une de ses extensions.

```text
 |-.gitignore   => pour exclure des trucs pas souhaités lors des push/commit avec git
 |-.prettierrc  => config de la super extension 'prettier' pour afficher joliment ceci et cela
 |-.vscode      => dossier de config de VSC
 | |-launch.json    => config des actions d'exécution/débogage souhaitées depuis VSC
 | |-settings.json  => config VSC / réglages markdownlint
```

#### Les fichiers pour définir les workflow de CI

Le fichiers ci-dessous contiennent la configuration pour les workflow de CI sur github.

```text
 |-.github
 | |-workflows
 | | |-tests_fonctionnels.yml  => config du workflow de CI pour les tests fonctionnels
 | | |-tests_integration.yml     => config du workflow de CI pour les tests d'intégration
```

#### Base de données MySQL

Dans cette partie on trouve les **données** MongoDB.

Deux fichiers JSON vous sont donnés, ils contiennent toutes les données sur les conseillers fédéraux et sur les cantons Suisses. Le fichier png est un screen-shot qui vous montrera les noms à utiliser pour la base de données MongoDB et pour ses collections de données.

```text
 |-mysql
 | |-banque.sql       => le script de (re)construction de la BD de production, y.c. les données
 | |-banque-tests.sql => le script de (re)construction de la BD de test, y.c. les données
 | |-banque.mwb       => fichier MySQLWorkbench de la base de données
 | |-schema.png       => copie d'écran du schéma de la BD depuis MySQLWorkbench
 ```

#### Le projet NodeJS

Région par région, voici les grandes zones existantes dans ce projet NodeJS ainsi que leur sens et utilité :

```text
 |-src


 | |-app.js         => le programme principal NodeJS qui sera exécuté au changement / le main() quoi...
 | |-server.js      => la partie écoute des appels API du programme principal NodeJS (séparée pour les tests)

 | |-server         => tout se qui se trouve là-dedans concerne la partie serveur

 | | |-config           => configuration et constantes pour tout le projet

 | | |-api              => contient l'ensemble des API du projet

 | | | |-controllers        => contient le code des api

 | | | | |-banque               => code des api de la banque

 | | | |-routes             => contient les chemins pour atteindre nos api (par ex /api/clients)

 | | |-loaders          => contient le code de démarrage/config de chaque librairie utilisée du projet


 | |-public         => tout se qui se trouve là-dedans concerne la partie cliente / statique

 | | |-favicon.ico
 | | |-index.html   => le HTML qui sera affiché sur le navigateur

 | | |-img          => les images référencées par l'HTML

 | | |-css          => les styles utilisés par l'HTML
 | | | |-app.css

 | | |-js           => les scripts Javascript utilisés par l'HTML
 | | | |-ctrl
 | | | | |-app.js       => le "cerveau" de notre application cliente

 | | | |-api            => tout ce qu'il faut pour appeler nos API sur le serveur
 ```

## Questionnaire

Voilà !

Le moment est venu de **prendre le temps d'explorer ces fichiers afin d'en comprendre leur sens, leur contenu**.

Et d'ensuite répondre à différentes questions dont le but est de vous assurer d'avoir bien compris les différentes parties de ce projet afin de pouvoir ensuite le réutiliser pour réaliser votre propre projet personnel.

**Très important :** si l'une ou l'autre de ces questions vous posera problème => notez-là dans votre fichier Word. Ainsi, lors de la phase de mise en commun, vous n'oublierez pas de faire toute la lumière requise sur cette importante partie.

[Questionnaire pour vérifier votre compréhension](/README-Etape_03_Questionnaire_comprehension.md)

## Retour à la consigne principale

Pour [retourner à la consigne principale](/README.md).
