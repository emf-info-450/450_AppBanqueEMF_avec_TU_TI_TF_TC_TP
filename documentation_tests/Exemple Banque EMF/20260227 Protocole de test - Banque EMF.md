# Protocole de test – Banque EMF

## 1. Contexte

Ce protocole de tests est établi selon [le concept de test - EMF Banque V1.1](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md).

**Date** : 27/02/2026\
**Testeur** : Otto GRAF

### 1.1 Traçabilité de la campagne historique

Les versions et révisions ci-dessous fixent un cadre précis et permettent la reproductibilité.

| Élément | Référence retenue pour l'exemple |
| :--- | :--- |
| Version applicative | Banque EMF **1.0.0**, selon le [`package.json` de cette révision](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/blob/9354abd78728e9444c14d5693dc213966851cc3c/package.json) |
| Commit de référence | [`9354abd`](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/commit/9354abd78728e9444c14d5693dc213966851cc3c) |
| Environnement | Configuration détaillée ci-dessous |
| Données initiales | Base `db_banque_emf_tests`, initialisée avec le [script SQL de la révision retenue](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/blob/698c8608187ae918c46f8611107c81a8e3ea5764/mysql/banque-tests.sql). L'état réel de la BD après campagne de tests n'est pas archivé. |
| Preuves | [Résultats consignés ci-dessous](#2-tests-effectués). Aucun journal, rapport ou lien vers une exécution CI datée ne permet de corroborer cette campagne. |

### 1.2 Versions des composants

| Composant | Version |
| :--- | :--- |
| Système d'exploitation | Ubuntu 24.04.3 LTS, x86_64 |
| Node.js | 20.20.0 |
| npm | 10.8.2 |
| Google Chrome | 145.0.7632.116, Linux, headless |
| MySQL | 8.4.8 |
| k6 | 1.6.0 |
| Docker Engine | 28.5.1 |
| Docker Compose | 2.39.4 |
| phpMyAdmin | 5.2.3 |
| Bootstrap (CSS et JS via CDN) | 5.3.0 |
| `@types/uuid` | 10.0.0 |
| `body-parser` | 2.2.2 |
| `compression` | 1.8.1 |
| `cors` | 2.8.6 |
| `dotenv` | 17.2.4 |
| `express` | 5.2.1 |
| `mysql2` | 3.16.3 |
| `supertest` | 7.2.2 |
| `swagger-jsdoc` | 6.2.8 |
| `swagger-ui-express` | 5.0.1 |
| `uuid` | 11.1.0 |
| `@eslint/js` | 9.39.2 |
| `@vitest/coverage-v8` | 4.0.6 |
| `@vitest/ui` | 4.0.6 |
| `cypress` | 15.10.0 |
| `eslint` | 9.39.2 |
| `globals` | 15.15.0 |
| `vitest` | 4.0.6 |
| `yaml` | 2.8.2 |
| `jest` | 30.2.0 |
| Vite (dépendance de Vitest) | 7.3.1 |

>>[!NOTE]
>>**Astuce pour compléter le tableau**  
>>
>>La commande ci-dessous (fonctionne sous macOS et Windows) affiche les noms et les versions exactes des dépendances directes.  
>>Elles sont lues de `package-lock.json` (toujours utiliser le fichier de verrouillage **de la révision testée** !)  
>>Les versions des outils externes (Node.js, navigateur, k6, OS, etc.) sont à relever séparément.
>>
>>```sh
>>node -e "const {packages} = require('./package-lock.json'); const root = packages['']; console.table(Object.keys({...root.dependencies, ...root.devDependencies}).sort().map(nom => ({librairie: nom, version: packages['node_modules/' + nom].version})));"
>>```

## 2. Tests effectués

### 2.1 Fonctionnels

#### 2.1.1 Tests unitaires

| ID | État | Commentaires |
| :--- | :--- | :--- |
| [UNIT-UTIL-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-util-01) | :white_check_mark: réussi | |
| [UNIT-UTIL-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-util-02) | :white_check_mark: réussi | |
| [UNIT-UTIL-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-util-03) | :white_check_mark: réussi | |
| [UNIT-UTIL-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-util-04) | :white_check_mark: réussi | |
| [UNIT-UTIL-05](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-util-05) | :white_check_mark: réussi | |

#### 2.1.2 Tests d’intégration (et unitaires) de l'API

| ID | État | Commentaires |
| :--- | :--- | :--- |
| [API-CLIENT-CREER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-creer-01) | :white_check_mark: réussi | |
| [API-CLIENT-CREER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-creer-02) | :white_check_mark: réussi | |
| [API-CLIENT-CREER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-creer-03) | :white_check_mark: réussi | |
| [API-CLIENT-CREER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-creer-04) | :white_check_mark: réussi | |
| [API-CLIENT-LISTE-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-liste-01) | :white_check_mark: réussi | |
| [API-CLIENT-LISTE-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-liste-02) | :white_check_mark: réussi | |
| [API-COMPTE-CREER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-creer-01) | :white_check_mark: réussi | |
| [API-COMPTE-CREER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-creer-02) | :white_check_mark: réussi | |
| [API-COMPTE-CREER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-creer-03) | :white_check_mark: réussi | |
| [API-COMPTE-CREER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-creer-04) | :white_check_mark: réussi | |
| [UNIT-COMPTE-CREER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-creer-01) | :white_check_mark: réussi | |
| [UNIT-COMPTE-CREER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-creer-02) | :white_check_mark: réussi | |
| [UNIT-COMPTE-CREER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-creer-03) | :white_check_mark: réussi | |
| [API-COMPTE-FERMER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-fermer-01) | :white_check_mark: réussi | |
| [API-COMPTE-FERMER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-fermer-02) | :white_check_mark: réussi | |
| [API-COMPTE-FERMER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-fermer-03) | :white_check_mark: réussi | |
| [API-COMPTE-DETAIL-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-detail-01) | :white_check_mark: réussi | |
| [API-COMPTE-DETAIL-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-detail-02) | :white_check_mark: réussi | |
| [UNIT-COMPTE-PAR-IBAN-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-par-iban-01) | :white_check_mark: réussi | |
| [UNIT-COMPTE-PAR-IBAN-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-par-iban-02) | :white_check_mark: réussi | |
| [UNIT-COMPTE-PAR-IBAN-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-par-iban-03) | :white_check_mark: réussi | |
| [API-COMPTE-RETIRER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-retirer-01) | :white_check_mark: réussi | |
| [API-COMPTE-RETIRER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-retirer-02) | :white_check_mark: réussi | |
| [API-COMPTE-RETIRER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-retirer-03) | :white_check_mark: réussi | |
| [API-COMPTE-RETIRER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-retirer-04) | :white_check_mark: réussi | |
| [API-COMPTE-RETIRER-05](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-retirer-05) | :red_circle: échoué | Défaut critique (4) <br> Le retrait est possible malgré un solde insuffisant |
| [API-COMPTE-VERSER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-verser-01) | :white_check_mark: réussi | |
| [API-COMPTE-VERSER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-verser-02) | :white_check_mark: réussi | |
| [API-COMPTE-VERSER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-verser-03) | :white_check_mark: réussi | |
| [API-COMPTE-VERSER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-verser-04) | :white_check_mark: réussi | |
| [API-COMPTE-VIREMENT-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-01) | :white_check_mark: réussi | |
| [API-COMPTE-VIREMENT-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-02) | :white_check_mark: réussi | |
| [API-COMPTE-VIREMENT-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-03) | :white_check_mark: réussi | |
| [API-COMPTE-VIREMENT-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-04) | :white_check_mark: réussi | |
| [API-COMPTE-VIREMENT-05](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-05) | :white_check_mark: réussi | |
| [API-COMPTE-VIREMENT-06](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-06) | :white_check_mark: réussi | |
| [API-COMPTE-LISTE-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-liste-01) | :white_check_mark: réussi | |
| [API-COMPTE-LISTE-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-liste-02) | :white_check_mark: réussi | |

#### 2.1.3 Tests end-to-end

| ID | État | Commentaires |
| :--- | :--- | :--- |
| [UI-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-ui-01) | :white_check_mark: réussi | |
| [UI-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-ui-02) | :white_check_mark: réussi | |
| [UI-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-ui-03) | :white_check_mark: réussi | |

### 2.2 Non fonctionnels

#### 2.2.1 Performance

| ID | État | Commentaires |
| :--- | :--- | :--- |
| [UI-PERF-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-ui-perf-01) | :white_check_mark: réussi | |
| [PERF-LOAD-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-perf-load-01) | :white_check_mark: réussi | |

#### 2.2.2 Conformité

| ID | État | Commentaires |
| :--- | :--- | :--- |
| [C-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-c-01) | :white_check_mark: réussi | |
| [C-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-c-02) | :warning: Warning | Défaut léger (2) <br> 4 warnings renvoyés par ESLint |

## 3. Interprétation du résultat

### 3.1 Métriques

- Un seul défaut léger détecté (bonnes pratiques dans le code)
- Un défaut critique : le solde du compte n'est pas vérifié, la sécurité demandée par le mandataire n'est pas assurée.

### 3.2 Risques résiduels

- **Défaut critique ouvert (4)** : [API-COMPTE-RETIRER-05](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-retirer-05) échoue dans cette campagne. Un retrait peut dépasser le solde disponible, contrairement à l'exigence décrite dans le concept. La validation de cette exigence reste bloquée jusqu'à correction et contre-test concluant.
- Les tests d'acceptation utilisateur n'ont pas été effectués. Il est possible que les cas de test ne couvrent pas tous les cas d'utilisation.

### 3.3 Leçons apprises

Le cahier des charges du mandataire n'avait pas été correctement traduit dans les tests ; tous les cas n'ont pas été couverts.

## 4. Conclusion et recommandation

- L'adaptation de l'API est urgente pour répondre aux critères de sécurité et respecter les limites de retrait.
- L'équipe de développement doit toujours vérifier le respect des bonnes pratiques.
- Refaire une vérification avec le mandataire pour ajouter des tests sur d'éventuelles contraintes oubliées.
