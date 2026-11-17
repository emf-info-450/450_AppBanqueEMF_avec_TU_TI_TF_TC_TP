# Protocole de test – Banque EMF 2.0.4

## 1. Contexte

Ce protocole de tests est établi selon [le concept de test - EMF Banque V1.1](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md).

**Date** : 16/11/2026\
**Testeur** : Otto GRAF + GitHub Actions, exécution automatisée des tests le 16.11.2026

### 1.1 Traçabilité de la campagne historique

Les versions et révisions ci-dessous fixent un cadre précis et permettent la reproductibilité.

| Élément | Référence retenue pour l'exemple |
| :--- | :--- |
| Version applicative | Banque EMF **2.0.4**, selon le [`package.json` de cette révision](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/blob/fcb1a1d3513c7da25c2840979915e18cca8cf317/package.json) |
| Commit de référence | [`fcb1a1d`](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/commit/fcb1a1d3513c7da25c2840979915e18cca8cf317) |
| Environnement | Configuration détaillée ci-dessous |
| Données initiales | Base `db_banque_emf_tests`, initialisée avec le [script SQL de la révision testée](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/blob/fcb1a1d3513c7da25c2840979915e18cca8cf317/mysql/banque-tests.sql) : quatre clients, six comptes et les mouvements de démonstration. Chaque job TI et TF possède sa propre base éphémère. |
| Preuves | Résultats et liens vers les exécutions GitHub Actions dans le tableau ci-dessus. |

### 1.2 Versions des composants

| Composant | Version |
| :--- | :--- |
| Système d'exploitation | Ubuntu 26.04.1 LTS, x86_64 |
| Noyau Linux | 7.0.0-1019-azure |
| Image runner | `ubuntu-26.04`, version `20261111.196.1` |
| Agent GitHub Actions | 2.338.2 |
| Node.js du projet | 26.13.1 |
| npm | 11.20.0 |
| Google Chrome | 157.0.8103.50, headless |
| Node.js du contexte Cypress | 24.22.1 |
| MySQL serveur | 9.7.4 |
| Client MySQL du runner | 8.4.13-0ubuntu0.26.04.2 |
| Docker Engine | 29.4.2 |
| Docker Compose | 5.1.3 |
| k6 (inventaire local complémentaire) | 2.0.0 (relevé local du 17/11/2026 ; hors CI) |
| phpMyAdmin | Non utilisé |
| Bootstrap (CSS et JS via CDN) | 5.3.9 |
| `compression` | 1.8.2 |
| `cors` | 2.8.6 |
| `dotenv` | 18.0.10 |
| `express` | 5.3.0 |
| `mysql2` | 3.24.6 |
| `swagger-jsdoc` | 6.3.0 |
| `swagger-ui-express` | 5.0.1 |
| `@eslint/js` | 10.0.1 |
| `@vitest/coverage-v8` | 5.1.0 |
| `@vitest/ui` | 5.1.0 |
| `cross-env` | 10.1.0 |
| `cypress` | 16.3.0 |
| `eslint` | 10.15.0 |
| `globals` | 17.14.0 |
| `jest` | 30.5.2 |
| `supertest` | 7.3.2 |
| `vite` | 8.3.8 |
| `vitest` | 5.1.0 |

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
>>

## 2. Tests effectués

### 2.0 Vue d'ensemble des tests effectués

| Famille | Preuve | Résultat |
| :--- | :--- | :--- |
| TU | [TU - Jest](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036141) | 1 fichier, 5 tests réussis. |
| TI | [TI - vitest](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) | 11 fichiers, 37 tests réussis ; artefacts `vitest-report`, dont `junit.xml`. |
| TF | [TF - Cypress](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955035706) | 2 specs, 4 tests réussis ; artefacts pour les captures et vidéos de cette exécution. |
| TC | [TC - ESLint](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955035784) | analyse terminée avec succès. |

Les journaux et artefacts de ces exécutions font foi pour ce commit. Les artefacts sont accessibles depuis les pages liées, dans la limite de leur conservation par GitHub.

### 2.1 Fonctionnels

#### 2.1.1 Tests unitaires Jest

| ID | État | Preuve |
| :--- | :--- | :--- |
| [UNIT-UTIL-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-util-01) | :white_check_mark: réussi | [Journal TU](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036141) |
| [UNIT-UTIL-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-util-02) | :white_check_mark: réussi | [Journal TU](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036141) |
| [UNIT-UTIL-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-util-03) | :white_check_mark: réussi | [Journal TU](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036141) |
| [UNIT-UTIL-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-util-04) | :white_check_mark: réussi | [Journal TU](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036141) |
| [UNIT-UTIL-05](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-util-05) | :white_check_mark: réussi | [Journal TU](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036141) |

#### 2.1.2 Tests lancés par Vitest : API et contrôleurs unitaires

Les **37 cas** ci-dessous comprennent **31 tests API et six tests unitaires avec mocks** (`UNIT-COMPTE-CREER-01` à `03` et `UNIT-COMPTE-PAR-IBAN-01` à `03`). Ces six tests ne sont pas des tests d'intégration avec une vraie base. Les cinq cas Jest précédents s'ajoutent à ce décompte.

| ID | État | Preuve |
| --- | --- | --- |
| [API-CLIENT-CREER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-creer-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-CLIENT-CREER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-creer-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-CLIENT-CREER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-creer-03) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-CLIENT-CREER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-creer-04) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-CLIENT-LISTE-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-liste-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-CLIENT-LISTE-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-client-liste-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-CREER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-creer-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-CREER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-creer-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-CREER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-creer-03) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-CREER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-creer-04) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [UNIT-COMPTE-CREER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-creer-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [UNIT-COMPTE-CREER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-creer-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [UNIT-COMPTE-CREER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-creer-03) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-FERMER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-fermer-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-FERMER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-fermer-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-FERMER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-fermer-03) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-DETAIL-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-detail-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-DETAIL-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-detail-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [UNIT-COMPTE-PAR-IBAN-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-par-iban-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [UNIT-COMPTE-PAR-IBAN-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-par-iban-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [UNIT-COMPTE-PAR-IBAN-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-unit-compte-par-iban-03) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-RETIRER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-retirer-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-RETIRER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-retirer-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-RETIRER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-retirer-03) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-RETIRER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-retirer-04) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-VERSER-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-verser-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-VERSER-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-verser-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-VERSER-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-verser-03) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-VERSER-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-verser-04) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-VIREMENT-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-VIREMENT-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-VIREMENT-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-03) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-VIREMENT-04](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-04) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-VIREMENT-05](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-05) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-VIREMENT-06](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-virement-06) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-LISTE-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-liste-01) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |
| [API-COMPTE-LISTE-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-api-compte-liste-02) | :white_check_mark: réussi | [Journal TI](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955036053) |

#### 2.1.3 Tests end-to-end

| ID | État | Preuve |
| :--- | :--- | :--- |
| [UI-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-ui-01) | :white_check_mark: réussi | [Journal TF](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955035706) |
| [UI-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-ui-02) | :white_check_mark: réussi | [Journal TF](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955035706) |
| [UI-03](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-ui-03) | :white_check_mark: réussi | [Journal TF](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955035706) |

### 2.2 Non fonctionnels

#### 2.2.1 Performance UI

| ID | État | Preuve |
| :--- | :--- | :--- |
| [UI-PERF-01](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-ui-perf-01) | :white_check_mark: réussi | [Journal TF](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955035706) |

#### 2.2.2 Conformité statique ESLint

| ID | État | Preuve |
| :--- | :--- | :--- |
| [C-02](./Concept%20de%20test%20-%20Banque%20EMF%20v1.1.md#cas-c-02) | :white_check_mark: réussi | [Journal TC](https://github.com/emf-info-450/450_AppBanqueEMF_avec_TU_TI_TF_TC_TP/actions/runs/43955035784) |

## 3. Interprétation du résultat

### 3.1 Métriques

- Quatre workflows terminés avec succès.
- **46 tests automatisés réussis** : 5 Jest + 37 Vitest + 4 Cypress ; aucun échec ni test ignoré signalé dans ces suites.
- En ajoutant l'analyse ESLint `C-02`, **47 cas/contrôles exécutés et réussis sur 47** dans le périmètre CI de cette campagne.
- Les deux contrôles hors CI et le cas de retrait non implémenté sont exclus de ce taux ; « 100 % réussis » ne signifie pas que tous les cas prévus par le concept sont couverts.

### 3.2 Risques résiduels

>>[!WARNING]
>>
>>⚠️ **La limitation du retrait au solde disponible** mérite encore une attention particulière ❗
>>
>>- cette fonctionnalité **"limitation du retrait au solde disponible"** n'est pas encore couverte par un test automatisé spécifique pour vérifier ce comportement attendu ❗
>>- la fonctionnalité de l'API ne vérifie donc peut-être pas encore cela correctement (fort probable)
>>- **La correction du défaut critique mentionné dans le protocole du 27 février n'est pas démontrée ici** ❗

Remarques, conséquences :

>>[!CAUTION]
>>
>>**La correction du défaut critique mentionné dans le protocole du 27 février n'est pas démontrée ici** ❗

### 3.3 Leçons apprises

Les fonctionnalités de base des API sont robustes et l'application résiste à la charge prévue.

Les tests implémentés et exécutés par la CI passent bien automatiquement à chaque commit/push et sans erreurs sur cette version 2.0.4.

## 4. Conclusion et recommandation

N.B. Les tests d'acceptation utilisateur et les tests de sécurité ne font pas partie de cette campagne.

Globalement, la campagne CI du 16 novembre 2026 est une réussie pour son périmètre attesté avec une exception :

- ⚠️ La fonctionnalité **"limitation du retrait au solde disponible"** n'est pour l'heure pas encore garantie ❗
