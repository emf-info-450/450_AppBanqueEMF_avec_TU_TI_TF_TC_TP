import request from 'supertest';
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import app from '../../../src/app.js';
import { mysql_pool } from '../../../src/server/loaders/mysqldb.js';
// import resetTestDatabase from '../../support/reset-database.js';

describe('GET /api/banque/comptes', () => {
    beforeEach(async () => {
        // await resetTestDatabase();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('API-COMPTE-LISTE-01 : retourne la liste des comptes avec un statut 200', async () => {
        const response = await request(app).get('/api/banque/comptes');

        expect(response.status).toBe(200);
        expect(response.body).toMatchObject({
            success: true,
            message: expect.any(String),
            comptes: expect.any(Array),
        });
    });

    it('API-COMPTE-LISTE-02 : renvoie une erreur 500 lorsque la lecture en base échoue (simulation d\'un échec grâce aux mocks)', async () => {
        const executeSpy = vi.spyOn(mysql_pool, 'execute').mockImplementationOnce(async () => {
            const connection = await mysql_pool.getConnection();
            try {
                throw new Error('db down');
            } finally {
                connection.release();
            }
        });

        const response = await request(app).get('/api/banque/comptes');

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('db down');

        executeSpy.mockRestore();
    });
});
