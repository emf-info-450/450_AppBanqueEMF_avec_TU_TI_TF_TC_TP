# Concept de Test – [Nom du projet / Produit]

_Proposition de plan de test basé sur un modèle HERMES simplifié. Ce plan de test ne contient pas les résultats des test, mais bien tout le contexte, la stratégie, la planification_

## 1. Objectifs de test

### 1.1 Contexte

Explication **courte** du contexte et du projet

### 1.2 Objectifs de test

Objectifs généraux couvrant tous les cas de tests, par exemple :

-   Test des cas limites
-   Vérifier la conformité aux normes xyz
-   Vérifier la conformité aux critères d’acceptation
-   Réduire les risques produit identifiés
-   Fournir une information fiable pour la décision de mise en production
-   Valider le fonctionnement attendu pour les utilisateurs finaux

### 1.2 Références

-   Exigences / User stories : [lien]
-   Risques
-   Normes applicables : [ISO / réglementations / Standards d'entreprise]

## 2. Stratégie

Définir l'intensité et le niveau des tests effectués, selon le modèle de cycle de développement logiciel, le budget, les risques (priorités). Comment éviter la redondance des tests, quelles sont les limites de l'environnement de test, Que veut-on automatiser.

## 3. Objet testé

-   Application / système :
-   Version / release :
-   Environnement cible :
-   Données :

## 4 Types de tests

### 4.1 Types et niveaux de test
Quels seront concrètement les tests réalisés?

-   Fonctionnels
    -   Tests unitaires
    -   Tests d’intégration
    -   Tests end-to-end
    -   Tests d’acceptation
-   Non fonctionnels :
    -   Performance
    -   Sécurité
    -   Utilisabilité
    -   Fiabilité
    -   ...

### 4.2 Périmètre exclu (Out of Scope)

-   Fonctionnalités exclues :
    -   …
-   Tests explicitement non réalisés :
    -   …

## 5. Environnement de test

Description et organisation de l'environnement de test (pratique) requis
### 5.1 Infrastructure et Outils
Vue d'ensemble de votre envrionnement de test avec outils et infrastructure nécessaires.
### 5.2 Données de test
Quelles sont les données utilisées dans vos tests?
### 5.3 Automatisation
Qu'est-ce qui est automatisé, qu'est-ce qui est manuel?

## 6. Decription des cas de test

Ici, chaque cas de test devrait être décrit en détail avec:
- les conditions préalables
- les étapes
- le résultat attendu 

Dans le cas de test automatisés en grand nombre, on donnera ici les catégories générales et les conditions, puis un lien vers la documentation détaillée des tests.


## 7 Cadre du test

### 7.1 Conditions de test
De quoi a-t-on besoin pour pouvoir démarrer le test? Par exemple

-   Environnement de test disponible à partir du [date]
-   Données de test fournies/anonymisées
-   Stabilité des exigences pendant l’itération
-   Connaissances préalables : ...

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

-   100 % des critères d’acceptation couverts
-   Aucun défaut bloquant ou critique ouvert
-   Risque résiduel accepté par les parties prenantes
- ...

### 8.2 Suivi et métriques

-   Avancement des tests
-   Taux de succès/échec
-   Nombre de défauts par sévérité
-   Couverture des exigences
-   Risque résiduel
- ...

### 8.3 Livrables finaux
-   Protocole de test
-   Liste des défauts ouverts
-   Leçons apprises
-   Décision de mise en production
- ...

