import { mysql_pool } from '../../../loaders/mysqldb.js';

export default async (req, res) => {

    // Obtenir les paramètres
    const { iban, montant } = req.body;

    // Vérifier le paramètre iban
    if (!iban || (typeof iban !== 'string')) {
        return res.status(406).json({
            success: false,
            message: "L'opération a échoué ! L'iban fourni n'est pas valable"
        });
    }

    // Vérifier le paramètre montant
    if (!montant || (typeof montant !== 'number') || (montant < 0)) {
        return res.status(406).json({
            success: false,
            message: "L'opération a échoué ! Le montant doit être fourni et doit être positif !"
        });
    }

    // Obtenir la connexion à la BD
    const dbConnexion = await mysql_pool.getConnection();

    try {

        // Débuter une nouvelle transaction
        await dbConnexion.beginTransaction();

        // Verrouiller ce compte
        await dbConnexion.query("SELECT pk_compte FROM t_comptes WHERE iban = ? FOR UPDATE", [iban]);

        // Mettre à jour le solde du compte
        const [resultUpdate] = await dbConnexion.query(`UPDATE t_comptes SET solde = solde + ? WHERE (iban = ?) AND (est_ferme = 0)`, [montant, iban]);
        if (resultUpdate.affectedRows !== 1) {
            throw new Error("Le compte n'a pas pu être mis à jour car il n'existe pas ou il a été fermé !");
        }

        // Ajouter une écriture expliquant ce qui s'est passé
        const [resultInsert] = await dbConnexion.query(
            `INSERT INTO t_mouvements (fk_compte_source, fk_compte_destination, quand, montant, quoi) VALUES ( NULL, (SELECT pk_compte FROM t_comptes WHERE iban = ?), CURRENT_TIMESTAMP(), ?, 'Versement en liquide')`,
            [iban, montant]);
        if (resultInsert.affectedRows !== 1) {
            throw new Error("L'historique des mouvements de ce compte n'a pas pu être mis à jour !");
        }

        // Tout s'est bien passé => on COMMIT tout ça !
        await dbConnexion.commit();

        return res.status(200).json({
            success: true,
            message: 'Versement effectué avec succès !'
        });

    } catch (err) {
        // Aïe, une exception ! Tout ne s'est PAS bien passé => on ROLLBACK tout ça !
        await dbConnexion.rollback();

        return res.status(500).json({
            success: false,
            message: `Le Versement n'a pas pu être effectué avec l'erreur [${err.message}]!`,
        });

    } finally {
        dbConnexion.release(); // Très important !
    }
};

/**
 * @swagger
 * /api/banque/compte/verser:
 *   post:
 *     tags:
 *       - Comptes
 *     summary: Effectue un versement en liquide sur un compte bancaire.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - iban
 *               - montant
 *             properties:
 *               iban:
 *                 type: string
 *                 description: IBAN du compte à créditer.
 *               montant:
 *                 type: number
 *                 format: double
 *                 minimum: 0
 *                 description: Montant à verser (positif).
 *     responses:
 *       '200':
 *         description: Versement réalisé avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       '406':
 *         description: Paramètres de requête invalides.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       '500':
 *         description: Erreur inattendue lors du versement.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
