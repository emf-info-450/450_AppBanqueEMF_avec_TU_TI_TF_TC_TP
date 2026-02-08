const MIN_LOADING_ANIMATION_TIME = 200;

export async function genericWebserviceCall(url, callParms, fnSuccessfull, fnUnsuccessfull, fnError) {

    let myCallParms = {};

    myCallParms.method = callParms.method;

    if ('headers' in callParms) {
        myCallParms.headers = callParms.headers;
    }

    if ('body' in callParms) {
        myCallParms.body = callParms.body;
    }

    if (typeof url !== 'string') {
        throw new Error(`Le paramètre 'url' doit être un string valable !`);
    }

    if (typeof myCallParms !== 'object' || !('method' in myCallParms)) {
        throw new Error(`Le paramètre 'callParms' doit être un object contenant au moins la clé 'method' et optionnellement les clés 'headers' et/ou 'body' !`);
    }

    // Curseur montre que ça bosse...
    document.body.style.cursor = 'wait';
    document.getElementById('loader').style.display = 'flex';

    try {
        const response = await fetch(encodeURI(url), myCallParms);
        const httpResultCode = response.status;
        const bodyjson = await response.json();

        if (response.ok && (httpResultCode >= 200 && httpResultCode < 300) && bodyjson.success) {
            if (typeof fnSuccessfull !== 'function') {
                throw new Error(`Le paramètre 'fnSuccessfull' doit être une méthode valable !`);
            } else {
                fnSuccessfull(bodyjson);
            }
        } else {
            if (typeof fnUnsuccessfull !== 'function') {
                alert(`Erreur : l'opération souhaitée n'a pas réussi !\n http result code = ${httpResultCode}\n\nMessage = ${bodyjson.message}`);
            } else {
                fnUnsuccessfull(bodyjson);
            }
        }
    } catch (error) {
        if (typeof fnError !== 'function') {
            console.error('----------------------------------------');
            console.error('Un appel API a généré une erreur : ' + error.message);
            console.error("Voici l'objet erreur reçu : " + JSON.stringify(error, null, 2));
            console.error('----------------------------------------');
            return false;
        } else {
            fnError(error);
        }
    } finally {
        // On remet le curseur à la normale après MIN_LOADING_ANIMATION_TIME [ms], le temps qu'on puisse le voir...
        setTimeout(() => {
            document.getElementById('loader').style.display = 'none';
            document.body.style.cursor = 'default';
        }, MIN_LOADING_ANIMATION_TIME);
    }

}

