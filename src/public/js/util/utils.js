
/**
 * Formate un nom complet de client de manière "standardisée", sous la forme d'une chaîne de 
 * caractère composée de :
 * - son prenom avec sa premiere lettre en majuscules suivi du reste en minuscules
 * - d'un espace
 * - de son nom tout en majuscules
 * 
 * Les éventuels espaces au début ou à la fin du nom et prénom sont ignorés. Par exemple 
 * un client de prénom "  john " et de nom " wICk " sera formaté ainsi "John WICK".
 * 
 * @param {string} prenom - Prénom du client.
 * @param {string} nom - Nom de famille du client.
 * 
 * @returns {string|null} Le nom formaté comme précité ou `null` si l'un des champs est manquant, 
 * qu'il n'est pas de type `string` ou qu'il n'a pas de contenu utile (vide).
 */
export function formaterNomClient(prenom, nom) {

    if (typeof prenom !== 'string' || typeof nom !== 'string') {
        return null;
    }

    const prenomNettoye = prenom.trim();
    const nomNettoye = nom.trim();

    if (prenomNettoye.length === 0 || nomNettoye.length === 0) {
        return null;
    }

    const prenomFormate =
        prenomNettoye.charAt(0).toUpperCase() + prenomNettoye.slice(1).toLowerCase();
    const nomFormate = nomNettoye.toUpperCase();

    return `${prenomFormate} ${nomFormate}`;
}

