import request from 'supertest';
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import crypto from 'node:crypto';
import app from '../../../src/app.js';
import { mysql_pool } from '../../../src/server/loaders/mysqldb.js';
// import resetTestDatabase from '../../support/reset-database.js';
import { generateUniqueIban } from './test-utils.js';

const BASE_URL = '/api/banque/compte/creer';

describe('POST /api/banque/compte/creer', () => {
    beforeEach(async () => {
        // await resetTestDatabase();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('API-COMPTE-CREER-01 : retourne 406 si pk_client est manquant', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ iban: 'CH00_TEST_MISSING_CLIENT' });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('pk_client');
    });

    it('API-COMPTE-CREER-02 : retourne 406 si iban est manquant', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ pk_client: 1 });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('iban');
    });

    it('API-COMPTE-CREER-03 : crée un nouveau compte de nom aléatoire et retourne 200', async () => {
        const uniqueIban = generateUniqueIban('CHTEST');

        const response = await request(app)
            .post(BASE_URL)
            .send({ pk_client: 1, iban: uniqueIban });

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.pk_compte).toEqual(expect.any(Number));

        const connection = await mysql_pool.getConnection();
        let rows;
        try {
            [rows] = await connection.query('SELECT iban FROM t_comptes WHERE iban = ?', [uniqueIban]);
        } finally {
            connection.release();
        }
        expect(rows).toHaveLength(1);
    });

    it('API-COMPTE-CREER-04 : renvoie 500 lorsque la création en base échoue (simulation d\'un échec grâce aux mocks)', async () => {
        const originalGetConnection = mysql_pool.getConnection.bind(mysql_pool);
        let connection;

        const getConnectionSpy = vi.spyOn(mysql_pool, 'getConnection').mockImplementationOnce(async () => {
            connection = await originalGetConnection();
            vi.spyOn(connection, 'query').mockRejectedValueOnce(new Error('insert failed'));
            return connection;
        });

        const response = await request(app)
            .post(BASE_URL)
            .send({ pk_client: 1, iban: generateUniqueIban('CHFAIL') });

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);

        if (connection && connection.query?.mockRestore) {
            connection.query.mockRestore();
        }
        getConnectionSpy.mockRestore();
    });
});
