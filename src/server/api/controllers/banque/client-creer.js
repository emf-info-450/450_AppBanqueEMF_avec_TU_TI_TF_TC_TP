import { mysql_pool } from '../../../loaders/mysqldb.js';

export default async (req, res) => {

    try {

        // Obtenir les paramètres 
        const { nom, prenom } = req.body;

        // Vérifier le paramètre nom
        if (!nom || (typeof nom !== 'string')) {
            return res.status(406).json({
                success: false,
                message: "L'opération a échoué ! Le nom fourni n'est pas valable"
            });
        }

        // Vérifier le paramètre nom
        if (!prenom || (typeof prenom !== 'string')) {
            return res.status(406).json({
                success: false,
                message: "L'opération a échoué ! Le prenom fourni n'est pas valable"
            });
        }

        // Ajouter ce client
        const [resultInsertClient] = await mysql_pool.query(`INSERT INTO t_clients (nom, prenom) VALUES ( ?, ? )`, [nom, prenom]);
        const creationReussie = (resultInsertClient.affectedRows === 1);

        return res.status(200).json({
            success: creationReussie,
            message: creationReussie ? 'Le client a été créé avec succès !' : 'Le client n\'a pas pu être créé !',
            pk_client: creationReussie ? resultInsertClient.insertId : null
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: `La lecture des clients a échoué avec l'erreur [${err.message}]!`,
            clients: null,
        });
    }
};

/**
 * @swagger
 * /api/banque/client/creer:
 *   post:
 *     tags:
 *       - Clients
 *     summary: Crée un nouveau client bancaire.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nom
 *               - prenom
 *             properties:
 *               nom:
 *                 type: string
 *               prenom:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Client créé avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 pk_client:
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
 *         description: Erreur inattendue lors de la création du client.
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
