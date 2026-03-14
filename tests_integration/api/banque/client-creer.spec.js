import request from 'supertest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import crypto from 'node:crypto';
import app from '../../../src/app.js';
import { mysql_pool } from '../../../src/server/loaders/mysqldb.js';

const BASE_URL = '/api/banque/client/creer';

describe('POST /api/banque/client/creer', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('API-CLIENT-CREER-01 : retourne 406 si le nom est manquant', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ prenom: 'Jean' });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('nom');
    });

    it('API-CLIENT-CREER-02 : retourne 406 si le prénom est manquant', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ nom: 'Dupont' });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('prenom');
    });

    it('API-CLIENT-CREER-03 : crée un nouveau client et retourne 200', async () => {
        const uniqueSuffix = crypto.randomBytes(6).toString('hex').toUpperCase();
        const nom = `TestNom-${uniqueSuffix}`;
        const prenom = `TestPrenom-${uniqueSuffix}`;

        const response = await request(app)
            .post(BASE_URL)
            .send({ nom, prenom });

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.pk_client).toEqual(expect.any(Number));

        const [rows] = await mysql_pool.query(
            'SELECT nom, prenom FROM t_clients WHERE pk_client = ?',
            [response.body.pk_client],
        );
        expect(rows).toHaveLength(1);
        expect(rows[0]).toMatchObject({ nom, prenom });
    });

    it('API-CLIENT-CREER-04 : renvoie 500 lorsque la création du client échoue', async () => {
        const querySpy = vi.spyOn(mysql_pool, 'query').mockRejectedValueOnce(new Error('insert failed'));

        const response = await request(app)
            .post(BASE_URL)
            .send({ nom: 'Nom', prenom: 'Prenom' });

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('insert failed');

        querySpy.mockRestore();
    });
});
