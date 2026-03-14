import request from 'supertest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import app from '../../../src/app.js';
import { generateUniqueIban, getCompteByIban, getMouvementsForIban } from './test-utils.js';

const BASE_URL = '/api/banque/compte/verser';

describe('POST /api/banque/compte/verser', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('API-COMPTE-VERSER-01 : retourne 406 si l’iban est manquant', async () => {
        const response = await request(app).post(BASE_URL).send({ montant: 40 });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('iban');
    });

    it('API-COMPTE-VERSER-02 : retourne 406 si le montant est invalide', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ iban: 'INVALID', montant: -20 });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('montant');
    });

    it('API-COMPTE-VERSER-03 : verse le montant demandé et enregistre un mouvement', async () => {
        const iban = generateUniqueIban('CHVERSE');

        const creation = await request(app)
            .post('/api/banque/compte/creer')
            .send({ pk_client: 1, iban });
        expect(creation.status).toBe(200);
        expect(creation.body.success).toBe(true);

        const response = await request(app)
            .post(BASE_URL)
            .send({ iban, montant: 80 });

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);

        const compte = await getCompteByIban(iban);
        expect(Number(compte.solde)).toBe(80);

        const mouvements = await getMouvementsForIban(iban);
        expect(mouvements.some((mouvement) => mouvement.quoi === 'Versement en liquide' && Number(mouvement.montant) === 80)).toBe(true);
    });

    it('API-COMPTE-VERSER-04 : renvoie 500 si le compte est introuvable', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ iban: generateUniqueIban('CHUNKNOWN'), montant: 50 });

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('n\'a pas pu être effectué');
    });
});
