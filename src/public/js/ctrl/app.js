import {
    webservice_request_liste_comptes,
    webservice_request_liste_operations_sur_compte,
    webservice_request_verser_argent_sur_compte,
    webservice_request_retirer_argent_du_compte,
    webservice_request_creer_nouveau_client,
    webservice_request_creer_nouveau_compte,
    webservice_request_liste_des_clients,
    webservice_request_fermer_compte,
    webservice_request_transferer_montant,
    webservice_request_version_application
} from '../api/call-my-api.js';

import { formaterNomClient } from '../util/utils.js';
//
// Initialiser l'application au 1er chargement de celle-ci
//
initializeApplication();

// Garde en mémoire le dernier compte dont on a affiché les opérations
let dernierIbanSelectionne = null;

function initializeApplication() {

    // Installer les écouteurs pour les boutons de l'ihm
    document.querySelector('#idBtnActionRefreshComptes').addEventListener('click', actionRefreshComptes);
    document.querySelector('#idButtonCreerClient').addEventListener('click', actionCreerClient);
    document.querySelector('#idButtonCreerCompte').addEventListener('click', actionCreerCompte);
    document.querySelector('#idButtonRefreshListeClients').addEventListener('click', actionRefreshListeClients);
    document.querySelector('#idButtonTransferer').addEventListener('click', actionTransfererMontant);

    // Rendre ces fonctions exportées "accessibles globalement". Car comme ceci est un module, même si elles sont export(ées),
    // elles ne seront pas visibles/injectées dans le DOM de la page.
    // Or certains boutons sont générés lors du traitement des données reçues en retour, dynamiquement, et leurs actions sont
    // définies avec des onClick="actionFermerCompte(ibanDuCompte)" ce qui ne fonctionnera pas si la méthode n'est pas connue.
    window.actionVerserSurCompte = actionVerserSurCompte;
    window.actionRetirerDuCompte = actionRetirerDuCompte;
    window.actionFermerCompte = actionFermerCompte;
    window.actionOperationsSurCompte = actionOperationsSurCompte;

    // Charger les listes dès l'ouverture/refresh de la page
    actionRefreshComptes();
    actionRefreshListeClients();
    afficheVersionApplication();
}

function actionCreerClient() {

    const nom = document.querySelector('#idInputNomClient').value;
    const prenom = document.querySelector('#idInputPrenomClient').value;

    webservice_request_creer_nouveau_client(nom, prenom, (reponse) => {
        alert(reponse.message);
        actionRefreshListeClients();
        document.querySelector('#idInputNomClient').value = '';
        document.querySelector('#idInputPrenomClient').value = '';
    });
}

function actionCreerCompte() {

    const iban = document.querySelector('#idInputIBANClient').value;
    const pk_client = document.querySelector('#idListeClients').value;

    webservice_request_creer_nouveau_compte(pk_client, iban, (reponse) => {
        alert(reponse.message);
        actionRefreshComptes();
    });
}

function actionRefreshListeClients() {

    webservice_request_liste_des_clients((reponse) => {

        // Vider le contenu de la liste actuelle
        const selectListeClients = document.querySelector('#idListeClients');
        selectListeClients.innerHTML = '';

        // Pour chaque client, créer une entrée dans la liste
        reponse.clients.forEach(client => {
            selectListeClients.innerHTML +=
                `<option value="${client.pk_client}">${formaterNomClient(client.prenom, client.nom)}</option>`;
        });
    });
}

function actionTransfererMontant() {
    const iban_source = document.querySelector('#idListeCompteSource').value;
    const iban_destination = document.querySelector('#idListeCompteDestination').value;
    const montant = document.querySelector('#idTextEditAmountToTransfert').value;

    webservice_request_transferer_montant(iban_source, iban_destination, montant, (reponse) => {
        alert(reponse.message);
        actionRefreshComptes();
        if (dernierIbanSelectionne === iban_source || dernierIbanSelectionne === iban_destination) {
            actionOperationsSurCompte(dernierIbanSelectionne);
        }
    });
}

export function actionVerserSurCompte(iban) {
    let montant = prompt("Veuillez entrer un montant à verser sur le compte : ");
    if (montant !== null) {
        webservice_request_verser_argent_sur_compte(iban, montant, (reponse) => {
            alert(reponse.message);
            actionRefreshComptes();
            if (dernierIbanSelectionne === iban) {
                actionOperationsSurCompte(iban);
            }
        });
    }
}

export function actionRetirerDuCompte(iban) {
    let montant = prompt("Veuillez entrer un montant à retirer du compte : ");
    if (montant !== null) {
        webservice_request_retirer_argent_du_compte(iban, montant, (reponse) => {
            alert(reponse.message);
            actionRefreshComptes();
            if (dernierIbanSelectionne === iban) {
                actionOperationsSurCompte(iban);
            }
        });
    }
}

export function actionFermerCompte(iban) {
    if (confirm("Voulez-vous vraiment fermer ce compte ?")) {
        webservice_request_fermer_compte(iban, (reponse) => {
            alert(reponse.message);
            actionRefreshComptes();
        });
    }
}

function actionRefreshComptes() {

    // Obtenir la liste de tous les comptes
    webservice_request_liste_comptes((reponse) => {

        // Vider le contenu de la table des comptes
        const tableComptesTBody = document.querySelector('#idTableComptes tbody');
        tableComptesTBody.innerHTML = '';

        // Puis la remplir avec les comptes reçus
        reponse.comptes.forEach(compte => {
            const celluleDesActions = compte.est_ferme ?
                `<th class="text-center">Compte fermé !</th>` :
                `<td class="text-center">
                    <button type="button" class="btn btn-success btn-sm" onclick="actionVerserSurCompte('${compte.iban}')">Verser</button>
                    <button type="button" class="btn btn-warning btn-sm" onclick="actionRetirerDuCompte('${compte.iban}')">Retirer</button>
                    <button type="button" class="btn btn-danger btn-sm" onclick="actionFermerCompte('${compte.iban}')">Fermer</button>
                </td>`;

            tableComptesTBody.innerHTML +=
                `<tr class="${compte.est_ferme ? 'table-danger' : ''} border border-dark">
                    <th scope="row"><a href="#" onclick="actionOperationsSurCompte('${compte.iban}')">${compte.iban}</a></th>
                    <td>${formaterNomClient(compte.prenom, compte.nom)}</td>
                    <td class="text-end ${(compte.solde < 0) ? "text-danger" : "text-success"}">${compte.solde_formatted} CHF</td>
                    ${celluleDesActions}
                </tr>`;
        });

        // Vider la liste des comptes source, puis la remplir avec les comptes reçus
        const selectListeCompteSource = document.querySelector('#idListeCompteSource');
        selectListeCompteSource.innerHTML = '';
        reponse.comptes.filter(compte => !compte.est_ferme).forEach(compte => {
            selectListeCompteSource.innerHTML +=
                `<option value="${compte.iban}">${formaterNomClient(compte.prenom, compte.nom)} (${compte.iban})</option>`;
        });

        // Vider la liste des comptes destination, puis la remplir avec les comptes reçus
        const selectListeCompteDestination = document.querySelector('#idListeCompteDestination');
        selectListeCompteDestination.innerHTML = '';
        reponse.comptes.filter(compte => !compte.est_ferme).forEach(compte => {
            selectListeCompteDestination.innerHTML +=
                `<option value="${compte.iban}">${formaterNomClient(compte.prenom, compte.nom)} (${compte.iban})</option>`;
        });
    });
}

export function actionOperationsSurCompte(iban) {
    dernierIbanSelectionne = iban;

    // Obtenir le détail des opérations sur ce compte iban
    webservice_request_liste_operations_sur_compte(iban, (reponse) => {

        // Modifier le titre <h2>
        const h2Mouvements = document.getElementById('idH2ZoneOperationsSurCompte');
        h2Mouvements.innerHTML = `<h2 id="idH2ZoneOperationsSurCompte">Opérations réalisées sur le compte : <span class="text-primary">${reponse.compte.iban}</span></h2>`;

        // Créer l'html de la table qui montre tous les mouvements
        let htmlTableMouvements = `<table id="idTableComptes" class="table table-hover table-bordered border border-dark">
                                    <thead class="table-dark border border-dark">
                                        <tr>
                                            <th scope="col">Quand</th>
                                            <th scope="col">De</th>
                                            <th scope="col">A</th>
                                            <th scope="col" class="text-end">Montant</th>
                                            <th scope="col">Quoi</th>
                                        </tr>
                                    </thead>
                                    <tbody>`;
        // Pour chaque mouvement reçu, l'ajouter dans le tableau
        reponse.mouvements.forEach(mouvement => {
            const source = mouvement.iban_source ? (mouvement.iban_source + ' (' + formaterNomClient(mouvement.prenom_client_source, mouvement.nom_client_source) + ')') : '-';
            const destination = mouvement.iban_destination ? (mouvement.iban_destination + ' (' + formaterNomClient(mouvement.prenom_client_destination, mouvement.nom_client_destination) + ')') : '-';
            const estEntreeArgent = (mouvement.iban_destination === reponse.compte.iban);
            const estSortieArgent = (mouvement.iban_source === reponse.compte.iban);
            htmlTableMouvements +=
                `<tr>
                    <td scope="col">${mouvement.quand}</td>
                    <td scope="col">${source}</td>
                    <td scope="col">${destination}</td>
                    <td scope="col" class="text-end ${estEntreeArgent ? 'text-success' : (estSortieArgent ? 'text-danger' : '')}">${(estSortieArgent ? '-' : '+')}${mouvement.montant_formatted} CHF</td>
                    <td scope="col">${mouvement.quoi}</td>
                </tr>`;
        });

        // Terminer l'html du tableau et sa fermeture
        htmlTableMouvements +=
            `<tr class="${reponse.compte.solde >= 0 ? 'table-success' : 'table-danger'} border border-dark">
            <td scope="col">${reponse.compte.quand}</td>
            <td scope="col"></td>
            <td scope="col"></td>
            <th scope="col" class="text-end ${reponse.compte.solde >= 0 ? 'text-success' : 'text-danger'}">${reponse.compte.solde_formatted} CHF</th>
            <td scope="col">Solde actuel</td>
        </tr>`;
        htmlTableMouvements += `</tbody></table>`;

        // Créer la table des mouvements, en tant que telle, en injectant son html au bon endroit
        const divTableMouvements = document.getElementById('idDivZoneOperationsSurCompte');
        divTableMouvements.innerHTML = htmlTableMouvements;

        // Scroller la vue pour que cette partie soit visible
        document.getElementById('idDivZoneApresOperationsSurCompte').scrollIntoView({ behavior: 'smooth' });
    });
}

function afficheVersionApplication() {
    const zoneVersion = document.getElementById('appVersion');
    if (!zoneVersion) {
        return;
    }

    webservice_request_version_application(
        (reponse) => { zoneVersion.textContent = `v${reponse.version}`; },
        () => { zoneVersion.textContent = 'version indisponible'; },
        () => { zoneVersion.textContent = 'version indisponible'; }
    );
}
