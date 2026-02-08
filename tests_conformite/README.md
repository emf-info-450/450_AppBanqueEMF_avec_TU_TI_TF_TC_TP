# Tests de conformité

Ce répertoire regroupe les scripts de contrôle de conformité complémentaires aux tests d'intégration et fonctionnels.

## Vérification de l'usage de `const`

- Commande: `npm run test:conformite`
- But: signaler les occurrences de `let` ou `var` dans `./src` afin d'encourager l'usage de `const`.
- Comportement: le script remonte des warnings détaillant le fichier, la ligne et l'instruction concernée. L'exécution retourne un code de sortie `0` afin de ne pas bloquer les pipelines existantes.

Adaptez l'algorithme ou ajoutez de nouveaux scripts dans ce dossier pour couvrir d'autres règles de conformité.
