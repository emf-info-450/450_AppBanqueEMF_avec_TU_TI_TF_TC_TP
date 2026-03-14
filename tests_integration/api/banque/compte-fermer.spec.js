import request from 'supertest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import app from '../../../src/app.js';
import { generateUniqueIban, getCompteByIban, getMouvementsForIban } from './test-utils.js';

const BASE_URL = '/api/banque/compte/fermer';

describe('DELETE /api/banque/compte/fermer', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('API-COMPTE-FERMER-01 : retourne 400 si l’iban est manquant', async () => {
        const response = await request(app).delete(BASE_URL).send({});

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('iban');
    });

    it('API-COMPTE-FERMER-02 : ferme un compte existant et renvoie 200', async () => {
        const iban = generateUniqueIban('CHFERME');

        const creation = await request(app)
            .post('/api/banque/compte/creer')
            .send({ pk_client: 1, iban });
        expect(creation.status).toBe(200);
        expect(creation.body.success).toBe(true);

        const response = await request(app)
            .delete(BASE_URL)
            .send({ iban });

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);

        const compte = await getCompteByIban(iban);
        expect(compte).not.toBeNull();
        expect(compte.est_ferme).toBe(1);
        expect(compte.solde).toBe('0.00');

        const mouvements = await getMouvementsForIban(iban);
        expect(mouvements.some((mouvement) => mouvement.quoi === 'Fermeture du compte')).toBe(true);
    });

    it('API-COMPTE-FERMER-03 : renvoie 500 lorsque le compte est introuvable', async () => {
        const response = await request(app)
            .delete(BASE_URL)
            .send({ iban: generateUniqueIban('CHINEX') });

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('Le compte n\'a pas pu être fermé');
    });

});
