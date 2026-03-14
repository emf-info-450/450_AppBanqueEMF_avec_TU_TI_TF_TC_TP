import request from 'supertest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import * as timers from 'timers/promises';
import app from '../../../src/app.js';
import { generateUniqueIban, setCompteSolde, getCompteByIban, getMouvementsForIban } from './test-utils.js';

const BASE_URL = '/api/banque/compte/virement';

describe('POST /api/banque/compte/virement', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('API-COMPTE-VIREMENT-01 : retourne 406 si l’iban source est manquant', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ iban_destination: 'CHDEST', montant: 10 });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('iban source');
    });

    it('API-COMPTE-VIREMENT-02 : retourne 406 si l’iban destination est manquant', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ iban_source: 'CHSRC', montant: 10 });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('iban destination');
    });

    it('API-COMPTE-VIREMENT-03 : retourne 406 si les ibans sont identiques', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ iban_source: 'CHSAME', iban_destination: 'CHSAME', montant: 10 });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('différents');
    });

    it('API-COMPTE-VIREMENT-04 : retourne 406 si le montant est invalide', async () => {
        const response = await request(app)
            .post(BASE_URL)
            .send({ iban_source: 'CHSRC', iban_destination: 'CHDEST', montant: -5 });

        expect(response.status).toBe(406);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('montant');
    });

    it('API-COMPTE-VIREMENT-05 : effectue un virement entre deux comptes', async () => {
        const ibanSource = generateUniqueIban('CHVRSRC');
        const ibanDestination = generateUniqueIban('CHVRDST');

        const creationSource = await request(app)
            .post('/api/banque/compte/creer')
            .send({ pk_client: 1, iban: ibanSource });
        expect(creationSource.status).toBe(200);
        expect(creationSource.body.success).toBe(true);

        const creationDestination = await request(app)
            .post('/api/banque/compte/creer')
            .send({ pk_client: 1, iban: ibanDestination });
        expect(creationDestination.status).toBe(200);
        expect(creationDestination.body.success).toBe(true);

        await setCompteSolde(ibanSource, 200);

        const response = await request(app)
            .post(BASE_URL)
            .send({ iban_source: ibanSource, iban_destination: ibanDestination, montant: 60 });

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Virement effectué avec succès !');
        expect(response.body.success).toBe(true);

        const compteSource = await getCompteByIban(ibanSource);
        const compteDestination = await getCompteByIban(ibanDestination);
        expect(Number(compteSource.solde)).toBe(140);
        expect(Number(compteDestination.solde)).toBe(60);

        const mouvementsSource = await getMouvementsForIban(ibanSource);
        expect(mouvementsSource.some((mouvement) => mouvement.quoi === 'Virement' && Number(mouvement.montant) === 60)).toBe(true);
    });

    it('API-COMPTE-VIREMENT-06 : renvoie 500 si un des comptes est introuvable', async () => {
        const ibanSource = generateUniqueIban('CHVRSRC');

        const creationSource = await request(app)
            .post('/api/banque/compte/creer')
            .send({ pk_client: 1, iban: ibanSource });
        expect(creationSource.status).toBe(200);
        expect(creationSource.body.success).toBe(true);

        await setCompteSolde(ibanSource, 50);

        const response = await request(app)
            .post(BASE_URL)
            .send({
                iban_source: ibanSource,
                iban_destination: generateUniqueIban('CHUNKNOWN'),
                montant: 20,
            });

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('n\'ont pas pu être mis à jour');
    });
});
