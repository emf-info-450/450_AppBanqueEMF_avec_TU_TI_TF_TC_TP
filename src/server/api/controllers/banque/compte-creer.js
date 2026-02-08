import { mysql_pool } from '../../../loaders/mysqldb.js';

export default async (req, res) => {

    // Obtenir les paramètres
    const { pk_client, iban } = req.body;

    // Vérifier le paramètre pk_client
    if (!pk_client || (typeof pk_client !== 'number')) {
        return res.status(406).json({
            success: false,
            message: "L'opération a échoué ! La pk_client fournie n'est pas valable"
        });
    }

    // Vérifier le paramètre nom
    if (!iban || (typeof iban !== 'string')) {
        return res.status(406).json({
            success: false,
            message: "L'opération a échoué ! Le iban fourni n'est pas valable"
        });
    }

    // Obtenir la connexion à la BD
    const dbConnexion = await mysql_pool.getConnection();

    try {
        // Débuter une nouvelle transaction
        await dbConnexion.beginTransaction();

        // Ajouter ce compte
        const [resultInsertCompte] = await dbConnexion.query(`INSERT INTO t_comptes (fk_client, iban, solde) VALUES ( ?, ?, 0 )`, [pk_client, iban]);
        const creationReussie = (resultInsertCompte.affectedRows === 1);
        if (!creationReussie) {
            return res.status(500).json({
                success: false,
                message: "L'opération a échoué ! Le nouveau compte n'a pas pu être créé !"
            });
        }

        // Ajouter une écriture expliquant ce qui s'est passé
        const [resultInsertEcriture] = await dbConnexion.query(`INSERT INTO t_mouvements (fk_compte_source, fk_compte_destination, quand, montant, quoi) VALUES ( NULL, ?, CURRENT_TIMESTAMP(), 0, 'Création du compte')`, [resultInsertCompte.insertId]);
        if (resultInsertEcriture.affectedRows !== 1) {
            throw new Error("L'opération a échoué ! L'ajout d'une écriture à l'historique des mouvements sur ce compte a échoué !");
        }

        // Tout s'est bien passé => on COMMIT tout ça !
        await dbConnexion.commit();

        return res.status(200).json({
            success: creationReussie,
            message: creationReussie ? 'Le compte a été créé avec succès !' : 'Le compte n\'a pas pu être créé !',
            pk_compte: creationReussie ? resultInsertCompte.insertId : null
        });

    } catch (err) {
        // Aïe, une exception ! Tout ne s'est PAS bien passé => on ROLLBACK tout ça !
        await dbConnexion.rollback();

        return res.status(500).json({
            success: false,
            message: `La lecture des clients a échoué avec l'erreur [${err.message}]!`,
            clients: null,
        });

    } finally {
        dbConnexion.release(); // Très important !
    }

};

/**
 * @swagger
 * /api/banque/compte/creer:
 *   post:
 *     tags:
 *       - Comptes
 *     summary: Crée un nouveau compte bancaire rattaché à un client.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - pk_client
 *               - iban
 *             properties:
 *               pk_client:
 *                 type: integer
 *                 description: Identifiant interne du client.
 *               iban:
 *                 type: string
 *                 description: IBAN unique du compte à créer.
 *     responses:
 *       '200':
 *         description: Compte créé avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 pk_compte:
 *                   type: integer
 *                   nullable: true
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
 *         description: Erreur inattendue lors de la création du compte.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 clients:
 *                   type: array
 *                   nullable: true
 *                   items:
 *                     type: object
 */
