import request from 'supertest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import app from '../../../src/app.js';
import { mysql_pool } from '../../../src/server/loaders/mysqldb.js';
import { generateUniqueIban, setCompteSolde } from './test-utils.js';

describe('GET /api/banque/compte/:iban', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('API-COMPTE-DETAIL-01 : retourne le détail d’un compte existant', async () => {
        const iban = generateUniqueIban('CHDETAIL');

        const creation = await request(app)
            .post('/api/banque/compte/creer')
            .send({ pk_client: 1, iban });
        expect(creation.status).toBe(200);
        expect(creation.body.success).toBe(true);

        await setCompteSolde(iban, 250);

        const response = await request(app).get(`/api/banque/compte/${iban}`);

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.compte).toMatchObject({
            iban,
            prenom: expect.any(String),
            nom: expect.any(String),
        });
        expect(Number(response.body.compte.solde)).toBe(250);
        expect(Array.isArray(response.body.mouvements)).toBe(true);
    });

    it('API-COMPTE-DETAIL-02 : renvoie 500 lorsque la base renvoie une erreur', async () => {
        const executeSpy = vi.spyOn(mysql_pool, 'execute').mockRejectedValueOnce(new Error('db error'));

        const response = await request(app).get('/api/banque/compte/IBAN_INEXISTANT');

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('db error');

        executeSpy.mockRestore();
    });
});
