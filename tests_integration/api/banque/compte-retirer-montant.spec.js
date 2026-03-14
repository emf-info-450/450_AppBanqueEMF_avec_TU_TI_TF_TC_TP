import request from 'supertest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import app from '../../../src/app.js';
import { generateUniqueIban, setCompteSolde, getCompteByIban, getMouvementsForIban } from './test-utils.js';

const BASE_URL = '/api/banque/compte/retirer';

describe('POST /api/banque/compte/retirer', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('API-COMPTE-RETIRER-01 : retourne 406 si l’iban est manquant', async () => {
        const response = await request(app).post(BASE_URL).send({ montant: 50 });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('iban');
    });

    it('API-COMPTE-RETIRER-02 : retourne 406 si le montant est invalide', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ iban: 'INVALID', montant: -10 });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('montant');
    });

    it('API-COMPTE-RETIRER-03 : retire le montant demandé et enregistre un mouvement', async () => {
        const iban = generateUniqueIban('CHRETRAIT');

        const creation = await request(app)
            .post('/api/banque/compte/creer')
            .send({ pk_client: 1, iban });
        expect(creation.status).toBe(200);
        expect(creation.body.success).toBe(true);

        await setCompteSolde(iban, 100);

        const response = await request(app)
            .post(BASE_URL)
            .send({ iban, montant: 30 });

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);

        const compte = await getCompteByIban(iban);
        expect(Number(compte.solde)).toBe(70);

        const mouvements = await getMouvementsForIban(iban);
        expect(mouvements.some((mouvement) => mouvement.quoi === 'Retrait en liquide' && Number(mouvement.montant) === 30)).toBe(true);
    });

    it('API-COMPTE-RETIRER-04 : renvoie 500 si le compte est introuvable', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ iban: generateUniqueIban('CHUNKNOWN'), montant: 50 });

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('n\'a pas pu être effectué');
    });
});
