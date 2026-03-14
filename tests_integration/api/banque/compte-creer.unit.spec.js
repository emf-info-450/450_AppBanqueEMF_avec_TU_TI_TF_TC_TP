import { describe, it, expect, beforeEach, vi } from 'vitest';

const mockConnection = {
    beginTransaction: vi.fn(),
    query: vi.fn(),
    commit: vi.fn(),
    rollback: vi.fn(),
    release: vi.fn(),
};

const getConnectionMock = vi.fn(() => Promise.resolve(mockConnection));

vi.mock('../../../src/server/loaders/mysqldb.js', () => ({
    __esModule: true,
    mysql_pool: {
        getConnection: getConnectionMock,
    },
}));

const { default: compteCreer } = await import('../../../src/server/api/controllers/banque/compte-creer.js');

const createResponse = () => {
    const res = {};
    res.status = vi.fn(() => res);
    res.json = vi.fn(() => res);
    return res;
};

describe('compteCreer controller (unit)', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockConnection.beginTransaction.mockClear();
        mockConnection.query.mockReset();
        mockConnection.commit.mockClear();
        mockConnection.rollback.mockClear();
        mockConnection.release.mockClear();
        getConnectionMock.mockClear();
    });

    it('UNIT-COMPTE-CREER-01 : valide la présence des paramètres requis', async () => {
        const req = { body: { pk_client: null, iban: null } };
        const res = createResponse();

        await compteCreer(req, res);

        expect(res.status).toHaveBeenCalledWith(406);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: false }));
        expect(getConnectionMock).not.toHaveBeenCalled();
    });

    it('UNIT-COMPTE-CREER-02 : insère un compte puis confirme la création', async () => {
        mockConnection.query
            .mockResolvedValueOnce([{ affectedRows: 1, insertId: 987 }])
            .mockResolvedValueOnce([{ affectedRows: 1 }]);

        const req = { body: { pk_client: 1, iban: 'CHTEST-UNIT' } };
        const res = createResponse();

        await compteCreer(req, res);

        expect(getConnectionMock).toHaveBeenCalledTimes(1);
        expect(mockConnection.beginTransaction).toHaveBeenCalledTimes(1);
        expect(mockConnection.commit).toHaveBeenCalledTimes(1);
        expect(mockConnection.rollback).not.toHaveBeenCalled();
        expect(mockConnection.release).toHaveBeenCalledTimes(1);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
            success: true,
            pk_compte: 987,
        }));
    });

    it('UNIT-COMPTE-CREER-03 : déclenche un rollback si une écriture échoue', async () => {
        mockConnection.query
            .mockResolvedValueOnce([{ affectedRows: 1, insertId: 999 }])
            .mockRejectedValueOnce(new Error('insert mouvement'));

        const req = { body: { pk_client: 1, iban: 'CHTEST-FAIL-MOUVEMENT' } };
        const res = createResponse();

        await compteCreer(req, res);

        expect(mockConnection.rollback).toHaveBeenCalledTimes(1);
        expect(mockConnection.commit).not.toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: false }));
    });
});
