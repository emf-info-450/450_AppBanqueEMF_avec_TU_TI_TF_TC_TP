import { mysql_pool } from '../../../loaders/mysqldb.js';

export default async (req, res) => {

    try {
        const [rows] = await mysql_pool.execute(
            `SELECT
                A.pk_compte AS pk_compte, A.iban AS iban, B.nom AS nom, B.prenom AS prenom, A.solde AS solde, FORMAT(A.solde, 2, 'de_CH') AS solde_formatted, A.est_ferme AS est_ferme
            FROM
                t_comptes A, t_clients B
            WHERE
                    (A.fk_client = B.pk_client)
            ORDER BY
                A.iban, B.nom, B.prenom`);

        return res.status(200).json({
            success: true,
            message: 'Opération effectuée avec succès !',
            comptes: rows,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: `La lecture des comptes a échoué avec l'erreur [${err.message}]!`,
            comptes: null,
        });
    }
};

/**
 * @swagger
 * /api/banque/comptes:
 *   get:
 *     tags:
 *       - Comptes
 *     summary: Liste tous les comptes bancaires actifs ou fermés.
 *     responses:
 *       '200':
 *         description: Liste des comptes récupérée avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 comptes:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       pk_compte:
 *                         type: integer
 *                       iban:
 *                         type: string
 *                       nom:
 *                         type: string
 *                       prenom:
 *                         type: string
 *                       solde:
 *                         type: number
 *                         format: double
 *                       solde_formatted:
 *                         type: string
 *                       est_ferme:
 *                         type: integer
 *       '500':
 *         description: Erreur inattendue lors de la récupération des comptes.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 comptes:
 *                   type: array
 *                   nullable: true
 *                   items:
 *                     type: object
 */
