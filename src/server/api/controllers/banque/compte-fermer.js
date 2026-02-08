import { mysql_pool } from '../../../loaders/mysqldb.js';

export default async (req, res) => {

    // Obtenir les paramètres
    const { iban } = req.body;
    if (!iban) {
        return res.status(400).json({
            success: false,
            message: 'Le paramètre iban est requis.'
        });
    }

    // Obtenir la connexion à la BD
    const dbConnexion = await mysql_pool.getConnection();

    try {

        // Débuter une nouvelle transaction
        await dbConnexion.beginTransaction();

        // Verrouiller ce compte
        await dbConnexion.query("SELECT pk_compte FROM t_comptes WHERE iban = ? FOR UPDATE", [iban]);

        // Obtenir le solde du compte pour pouvoir rembourser le client et fermer le compte
        const [rows] = await dbConnexion.execute(`SELECT solde FROM t_comptes WHERE (iban = ?) AND (est_ferme = 0)`, [iban]);
        if (!rows || rows.length != 1) {
            throw new Error("L'opération a échoué ! Le compte n'a pas pu être fermé car il n'existe pas ou il est déjà fermé !");
        }
        const soldeActuel = rows[0].solde;

        // Mettre à jour le compte pour le fermer
        const [resultUpdate] = await dbConnexion.query(`UPDATE t_comptes SET est_ferme = 1, solde = 0 WHERE (iban = ?) AND (est_ferme = 0)`, [iban]);
        const majReussie = (resultUpdate.affectedRows === 1);
        if (!majReussie) {
            throw new Error("L'opération a échoué ! Le compte n'a pas pu être fermé car il n'existe pas ou il est déjà fermé !");
        }

        // Ajouter une écriture expliquant ce qui s'est passé
        const [resultInsert] = await dbConnexion.query(
            `INSERT INTO t_mouvements (fk_compte_source, fk_compte_destination, quand, montant, quoi) VALUES ( (SELECT pk_compte FROM t_comptes WHERE iban = ?), NULL, CURRENT_TIMESTAMP(), ?, 'Fermeture du compte')`,
            [iban, soldeActuel]);
        if (resultInsert.affectedRows !== 1) {
            throw new Error("L'opération a échoué ! L'ajout d'une écriture à l'historique des mouvements sur ce compte a échoué !");
        }

        // Tout s'est bien passé => on COMMIT tout ça !
        await dbConnexion.commit();

        return res.status(200).json({
            success: true,
            message: 'Le compte a été fermé avec succès !'
        });

    } catch (err) {
        // Aïe, une exception ! Tout ne s'est PAS bien passé => on ROLLBACK tout ça !
        await dbConnexion.rollback();

        return res.status(500).json({
            success: false,
            message: `Le compte n'a pas pu être fermé avec l'erreur [${err.message}]!`,
        });

    } finally {
        dbConnexion.release(); // Très important !
    }

};

/**
 * @swagger
 * /api/banque/compte/fermer:
 *   delete:
 *     tags:
 *       - Comptes
 *     summary: Ferme un compte bancaire et rembourse le solde au client.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - iban
 *             properties:
 *               iban:
 *                 type: string
 *                 description: IBAN du compte à fermer.
 *     responses:
 *       '200':
 *         description: Compte fermé avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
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
 *       '500':
 *         description: Erreur inattendue lors de la fermeture du compte.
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
