import { describe, it, expect, beforeEach, vi } from 'vitest';

const executeMock = vi.fn();

vi.mock('../../../src/server/loaders/mysqldb.js', () => ({
    __esModule: true,
    mysql_pool: {
        execute: executeMock,
    },
}));

const { default: compteParIban } = await import('../../../src/server/api/controllers/banque/compte-par-iban.js');

const createResponse = () => {
    const res = {};
    res.status = vi.fn(() => res);
    res.json = vi.fn(() => res);
    return res;
};

describe('compte-par-iban controller (unit)', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('UNIT-COMPTE-PAR-IBAN-01 : retourne 400 quand l’iban est manquant', async () => {
        const req = { params: {} };
        const res = createResponse();

        await compteParIban(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: false }));
        expect(executeMock).not.toHaveBeenCalled();
    });

    it('UNIT-COMPTE-PAR-IBAN-02 : retourne 200 quand les données sont trouvées', async () => {
        executeMock
            .mockResolvedValueOnce([[{
                pk_compte: 1,
                iban: 'CHTEST',
                nom: 'Doe',
                prenom: 'John',
                solde: 100,
                solde_formatted: '100.00',
                quand: '01.01.2024 00:00:00',
            }]])
            .mockResolvedValueOnce([[]]);

        const req = { params: { iban: 'CHTEST' } };
        const res = createResponse();

        await compteParIban(req, res);

        expect(executeMock).toHaveBeenCalledTimes(2);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
            success: true,
            compte: expect.objectContaining({ iban: 'CHTEST' }),
            mouvements: expect.any(Array),
        }));
    });

    it('UNIT-COMPTE-PAR-IBAN-03 : retourne 500 lorsqu’une requête échoue', async () => {
        executeMock.mockRejectedValueOnce(new Error('db failure'));

        const req = { params: { iban: 'CHTEST' } };
        const res = createResponse();

        await compteParIban(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
            success: false,
            compte: null,
            mouvements: null,
        }));
    });
});
