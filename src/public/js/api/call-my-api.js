import { genericWebserviceCall } from './generic-webservice-call/generic-webservice-call.js';

const myNodeJS_API_URL_BASE = '/api';

export function webservice_request_liste_comptes(fnSuccessfull, fnUnsuccessfull, fnError) {
    genericWebserviceCall(
        `${myNodeJS_API_URL_BASE}/banque/comptes`,
        { method: 'GET', headers: { 'Content-Type': 'application/json' } },
        fnSuccessfull, fnUnsuccessfull, fnError);
}

export function webservice_request_liste_operations_sur_compte(iban, fnSuccessfull, fnUnsuccessfull, fnError) {
    genericWebserviceCall(
        `${myNodeJS_API_URL_BASE}/banque/compte/${iban}`,
        { method: 'GET', headers: { 'Content-Type': 'application/json' } },
        fnSuccessfull, fnUnsuccessfull, fnError);
}

export function webservice_request_liste_des_clients(fnSuccessfull, fnUnsuccessfull, fnError) {
    genericWebserviceCall(
        `${myNodeJS_API_URL_BASE}/banque/clients`,
        { method: 'GET', headers: { 'Content-Type': 'application/json' } },
        fnSuccessfull, fnUnsuccessfull, fnError);
}

export function webservice_request_verser_argent_sur_compte(iban, montant, fnSuccessfull, fnUnsuccessfull, fnError) {
    montant = parseFloat(montant);
    genericWebserviceCall(
        `${myNodeJS_API_URL_BASE}/banque/compte/verser`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ iban, montant }) },
        fnSuccessfull, fnUnsuccessfull, fnError);
}

export function webservice_request_retirer_argent_du_compte(iban, montant, fnSuccessfull, fnUnsuccessfull, fnError) {
    montant = parseFloat(montant);
    genericWebserviceCall(
        `${myNodeJS_API_URL_BASE}/banque/compte/retirer`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ iban, montant }) },
        fnSuccessfull, fnUnsuccessfull, fnError);
}

export function webservice_request_creer_nouveau_client(nom, prenom, fnSuccessfull, fnUnsuccessfull, fnError) {
    genericWebserviceCall(
        `${myNodeJS_API_URL_BASE}/banque/client/creer`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nom, prenom }) },
        fnSuccessfull, fnUnsuccessfull, fnError);
}

export function webservice_request_creer_nouveau_compte(pk_client, iban, fnSuccessfull, fnUnsuccessfull, fnError) {
    pk_client = parseInt(pk_client);
    genericWebserviceCall(
        `${myNodeJS_API_URL_BASE}/banque/compte/creer`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pk_client, iban }) },
        fnSuccessfull, fnUnsuccessfull, fnError);
}

export function webservice_request_fermer_compte(iban, fnSuccessfull, fnUnsuccessfull, fnError) {
    genericWebserviceCall(
        `${myNodeJS_API_URL_BASE}/banque/compte/fermer`,
        { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ iban }) },
        fnSuccessfull, fnUnsuccessfull, fnError);
}

export function webservice_request_transferer_montant(iban_source, iban_destination, montant, fnSuccessfull, fnUnsuccessfull, fnError) {
    montant = parseFloat(montant);
    genericWebserviceCall(
        `${myNodeJS_API_URL_BASE}/banque/compte/virement`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ iban_source, iban_destination, montant }) },
        fnSuccessfull, fnUnsuccessfull, fnError);
}

export function webservice_request_version_application(fnSuccessfull, fnUnsuccessfull, fnError) {
    genericWebserviceCall(
        `${myNodeJS_API_URL_BASE}/version`,
        { method: 'GET', headers: { 'Content-Type': 'application/json' } },
        fnSuccessfull, fnUnsuccessfull, fnError);
}
