import http from 'k6/http';
import { check, sleep } from 'k6';

// URL cible : permet de tester l'app en local ou sur un autre environnement
const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
// Seuil max accepte pour le temps de reponse (en millisecondes)
const MAX_RESPONSE_MS = 250;

export const options = {
    // Scénario de charge (petite montée + pic + retour au calme)
    stages: [
        { duration: '3s', target: 10 },   // chauffe
        { duration: '10s', target: 500 }, // pic de charge
        { duration: '10s', target: 10 },  // retour au calme
        { duration: '3s', target: 0 },    // descente
    ],
    thresholds: {
        http_req_failed: ['rate<0.005'],   // <0.5% d'erreurs
        // 95% des requetes doivent etre sous le seuil fixe
        http_req_duration: [`p(95)<${MAX_RESPONSE_MS}`],
    },
};

export default function () {
    const res = http.get(`${BASE_URL}/api/banque/comptes`);
    check(res, {
        'status 200': (r) => r.status === 200,
        // Verifie que chaque requete respecte le temps de reponse voulu
        [`response time < ${MAX_RESPONSE_MS}ms`]: (r) => r.timings.duration < MAX_RESPONSE_MS,
    });
    sleep(1);
}
