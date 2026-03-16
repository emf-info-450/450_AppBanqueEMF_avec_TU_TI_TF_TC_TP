# Protocole de Test –  Banque EMF

## 1. Contexte

Ce protocole de tests est établi selon le concept de test [EMF Banque V1.1](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md).

**Date**: 27/02/2026  
**Testeur**: Otto GRAF

## 2. Tests effectués

### 2.1 Fonctionnels

#### 2.1.1 Tests unitaires

| ID | Etat | Commentaires |
|---|---|---|
| [UNIT-UTIL-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L159) | :white_check_mark: réussi |  |
| [UNIT-UTIL-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L160) | :white_check_mark: réussi |  |
| [UNIT-UTIL-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L161) | :white_check_mark: réussi |  |
| [UNIT-UTIL-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L162) | :white_check_mark: réussi |  |
| [UNIT-UTIL-05](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L163) | :white_check_mark: réussi |  |

#### 2.1.2 Tests d’intégration (et unitaires) de l'API

| ID | Etat | Commentaires |
|---|---|---|
| [API-CLIENT-CREER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L175) | :white_check_mark: réussi |  |
| [API-CLIENT-CREER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L176) | :white_check_mark: réussi |  |
| [API-CLIENT-CREER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L177) | :white_check_mark: réussi |  |
| [API-CLIENT-CREER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L178) | :white_check_mark: réussi |  |
| [API-CLIENT-LISTE-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L179) | :white_check_mark: réussi |  |
| [API-CLIENT-LISTE-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L180) |:white_check_mark: réussi  |  |
| [API-COMPTE-CREER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L181) | :white_check_mark: réussi |  |
| [API-COMPTE-CREER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L182) | :white_check_mark: réussi |  |
| [API-COMPTE-CREER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L183) | :white_check_mark: réussi |  |
| [API-COMPTE-CREER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L184) | :white_check_mark: réussi |  |
| [UNIT-COMPTE-CREER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L185) | :white_check_mark: réussi |  |
| [UNIT-COMPTE-CREER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L186) | :white_check_mark: réussi |  |
| [UNIT-COMPTE-CREER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L187) | :white_check_mark: réussi |  |
| [API-COMPTE-FERMER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L188) | :white_check_mark: réussi |  |
| [API-COMPTE-FERMER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L189) | :white_check_mark: réussi |  |
| [API-COMPTE-FERMER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L190) | :white_check_mark: réussi |  |
| [API-COMPTE-DETAIL-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L191) | :white_check_mark: réussi |  |
| [API-COMPTE-DETAIL-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L192) | :white_check_mark: réussi |  |
| [UNIT-COMPTE-PAR-IBAN-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L193) | :white_check_mark: réussi |  |
| [UNIT-COMPTE-PAR-IBAN-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L194) | :white_check_mark: réussi |  |
| [UNIT-COMPTE-PAR-IBAN-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L195) | :white_check_mark: réussi |  |
| [API-COMPTE-RETIRER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L196) | :white_check_mark: réussi |  |
| [API-COMPTE-RETIRER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L197) | :white_check_mark: réussi |  |
| [API-COMPTE-RETIRER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L198) | :white_check_mark: réussi |  |
| [API-COMPTE-RETIRER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L199) | :white_check_mark: réussi |  |
| [API-COMPTE-RETIRER-05](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L153) | :red_circle: échoué | Defaut critique (4) <br> Le retrait est possible malgré un solde insuffisant |
| [API-COMPTE-VERSER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L200) | :white_check_mark: réussi |  |
| [API-COMPTE-VERSER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L201) | :white_check_mark: réussi |  |
| [API-COMPTE-VERSER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L202) | :white_check_mark: réussi |  |
| [API-COMPTE-VERSER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L203) | :white_check_mark: réussi |  |
| [API-COMPTE-VIREMENT-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L204) | :white_check_mark: réussi |  |
| [API-COMPTE-VIREMENT-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L205) | :white_check_mark: réussi |  |
| [API-COMPTE-VIREMENT-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L206) | :white_check_mark: réussi |  |
| [API-COMPTE-VIREMENT-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L207) | :white_check_mark: réussi |  |
| [API-COMPTE-VIREMENT-05](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L208) | :white_check_mark: réussi |  |
| [API-COMPTE-VIREMENT-06](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L209) | :white_check_mark: réussi |  |
| [API-COMPTE-LISTE-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L210) | :white_check_mark: réussi |  |
| [API-COMPTE-LISTE-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L211) | :white_check_mark: réussi |  |

#### 2.1.3 Tests end-to-end

| ID | Etat | Commentaires |
|---|---|---|
| [UI-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L224) | :white_check_mark: réussi |  |
| [UI-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L225) | :white_check_mark: réussi |  |
| [UI-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L226) | :white_check_mark: réussi |  |


### 2.2 Non fonctionnels

#### 2.2.1 Performance

| ID | Etat | Commentaires |
|---|---|---|
| [UI-PERF-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L239) | :white_check_mark: réussi |  |
| [PERF-LOAD-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L240) | :white_check_mark: réussi |  |

#### 2.2.2 Conformité

| ID | Etat | Commentaires |
|---|---|---|
| [C-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L147) | :white_check_mark: réussi |  |
| [C-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#L148) | :warning: Warning |  Défaut léger (2) <br> 4 warnings renvoyés par ESLint|

## 3 Interprétation du résultat

### 3.1 Métriques

-   Un seul défaut léger détecté (bonnes pratiques dans le code)
-   Un défaut critique: le solde du compte n'est pas vérifié, la sécurité demandée par le mandataire n'est pas assurée.

### 3.2 Risque résiduel

-   Les tests d'acceptation utilisateur n'ont pas été effectués. Il est possible que les cas de test ne couvrent pas tous les cas d'utilisation.

### 3.3 Leçons apprises

Le cahier des charges du mandataire n'avait pas été correctement traduit dans les tests; tous les cas n'ont pas été couverts.

### 4 Conclusion et Recommandation

-   L'adaptation de l'API est urgente pour répondre aux critères de sécurité et respecter les limites de retrait.
-   L'équipe de développement doit toujours vérifier le respect des bonnes pratiques
-   Refaire une vérification avec le mandataire pour ajouter des tests sur des éventuelles contraintes oubliées.
