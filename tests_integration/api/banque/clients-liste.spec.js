import request from 'supertest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import app from '../../../src/app.js';
import { mysql_pool } from '../../../src/server/loaders/mysqldb.js';

const BASE_URL = '/api/banque/clients';

describe('GET /api/banque/clients', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('API-CLIENT-LISTE-01 : retourne la liste des clients avec un statut 200', async () => {
        const response = await request(app).get(BASE_URL);

        expect(response.status).toBe(200);
        expect(response.body).toMatchObject({
            success: true,
            message: expect.any(String),
            clients: expect.any(Array),
        });
    });

    it('API-CLIENT-LISTE-02 : renvoie une erreur 500 lorsque la lecture en base échoue', async () => {
        const executeSpy = vi.spyOn(mysql_pool, 'execute').mockRejectedValueOnce(new Error('db down'));

        const response = await request(app).get(BASE_URL);

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('db down');

        executeSpy.mockRestore();
    });
});
