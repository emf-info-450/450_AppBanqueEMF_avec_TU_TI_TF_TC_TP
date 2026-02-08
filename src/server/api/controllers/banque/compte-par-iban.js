import { mysql_pool } from '../../../loaders/mysqldb.js';

export default async (req, res) => {

    const iban = req.params.iban;
    if (!iban) {
        return res.status(400).json({
            success: false,
            message: 'Le paramètre iban est requis.',
            compte: null,
            mouvements: null
        });
    }

    try {

        const [rows] = await mysql_pool.execute(
            `SELECT
                A.pk_compte AS pk_compte, A.iban AS iban, B.nom AS nom, B.prenom AS prenom, A.solde AS solde, FORMAT(A.solde, 2, 'de_CH') AS solde_formatted, DATE_FORMAT(CURRENT_TIME(), '%d.%m.%Y %H:%i:%s') AS quand
            FROM
                t_comptes A, t_clients B
            WHERE
                (A.fk_client = B.pk_client) AND
                (A.iban = ?)`,
            [iban]);

        const [mouvements] = await mysql_pool.execute(
            `SELECT
                DATE_FORMAT(m.quand, '%d.%m.%Y %H:%i:%s') AS quand,
                m.montant AS montant,
                FORMAT(m.montant, 2, 'de_CH') AS montant_formatted,
                cs.iban AS iban_source,
                clis.nom AS nom_client_source,
                clis.prenom AS prenom_client_source,
                cd.iban AS iban_destination,
                clid.nom AS nom_client_destination,
                clid.prenom AS prenom_client_destination,
                m.quoi AS quoi
            FROM t_mouvements m
                LEFT JOIN t_comptes cs ON m.fk_compte_source = cs.pk_compte
                LEFT JOIN t_clients clis ON cs.fk_client = clis.pk_client
                LEFT JOIN t_comptes cd ON m.fk_compte_destination = cd.pk_compte
                LEFT JOIN t_clients clid ON cd.fk_client = clid.pk_client
            WHERE                
                (cs.iban = ?) OR
                (cd.iban = ?)
            ORDER BY
                m.quand ASC`,
            [iban, iban]);

        return res.status(200).json({
            success: true,
            message: 'Opération effectuée avec succès !',
            compte: rows[0],
            mouvements: mouvements
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: `La lecture des comptes a échoué avec l'erreur [${err.message}]!`,
            compte: null,
            mouvements: null
        });
    }
};

/**
 * @swagger
 * /api/banque/compte/{iban}:
 *   get:
 *     tags:
 *       - Comptes
 *     summary: Récupère le détail d'un compte et son historique des mouvements.
 *     parameters:
 *       - in: path
 *         name: iban
 *         required: true
 *         schema:
 *           type: string
 *         description: IBAN du compte à consulter.
 *     responses:
 *       '200':
 *         description: Détails du compte récupérés avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 compte:
 *                   type: object
 *                   nullable: true
 *                   properties:
 *                     pk_compte:
 *                       type: integer
 *                     iban:
 *                       type: string
 *                     nom:
 *                       type: string
 *                     prenom:
 *                       type: string
 *                     solde:
 *                       type: number
 *                       format: double
 *                     solde_formatted:
 *                       type: string
 *                     quand:
 *                       type: string
 *                 mouvements:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       quand:
 *                         type: string
 *                       montant:
 *                         type: number
 *                         format: double
 *                       montant_formatted:
 *                         type: string
 *                       iban_source:
 *                         type: string
 *                         nullable: true
 *                       nom_client_source:
 *                         type: string
 *                         nullable: true
 *                       prenom_client_source:
 *                         type: string
 *                         nullable: true
 *                       iban_destination:
 *                         type: string
 *                         nullable: true
 *                       nom_client_destination:
 *                         type: string
 *                         nullable: true
 *                       prenom_client_destination:
 *                         type: string
 *                         nullable: true
 *                       quoi:
 *                         type: string
 *       '400':
 *         description: Paramètre iban manquant.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 compte:
 *                   type: object
 *                   nullable: true
 *                 mouvements:
 *                   type: array
 *                   nullable: true
 *                   items:
 *                     type: object
 *       '500':
 *         description: Erreur inattendue lors de la récupération du compte.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 compte:
 *                   type: object
 *                   nullable: true
 *                 mouvements:
 *                   type: array
 *                   nullable: true
 *                   items:
 *                     type: object
 */
