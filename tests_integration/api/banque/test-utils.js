import crypto from 'node:crypto';
import { mysql_pool } from '../../../src/server/loaders/mysqldb.js';

export const generateUniqueIban = (prefix = 'CHTEST') => `${prefix}-${crypto.randomBytes(8).toString('hex').toUpperCase()}`;

export const getCompteByIban = async (iban) => {
    const [rows] = await mysql_pool.query(
        'SELECT pk_compte, fk_client, solde, est_ferme FROM t_comptes WHERE iban = ?',
        [iban],
    );
    return rows[0] ?? null;
};

export const setCompteSolde = async (iban, solde) => {
    await mysql_pool.query('UPDATE t_comptes SET solde = ? WHERE iban = ?', [solde, iban]);
};

export const getMouvementsForIban = async (iban) => {
    const [rows] = await mysql_pool.query(
        `SELECT *
        FROM t_mouvements
        WHERE fk_compte_source = (SELECT pk_compte FROM t_comptes WHERE iban = ?)
        OR fk_compte_destination = (SELECT pk_compte FROM t_comptes WHERE iban = ?)
        ORDER BY quand DESC`,
        [iban, iban],
    );
    return rows;
};
