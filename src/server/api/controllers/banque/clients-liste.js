import { mysql_pool } from '../../../loaders/mysqldb.js';

export default async (req, res) => {

    try {

        const [rows] = await mysql_pool.execute(`SELECT pk_client, nom, prenom FROM t_clients ORDER BY nom, prenom`);

        return res.status(200).json({
            success: true,
            message: 'Opération effectuée avec succès !',
            clients: rows,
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
 * /api/banque/clients:
 *   get:
 *     tags:
 *       - Clients
 *     summary: Liste tous les clients de la banque.
 *     responses:
 *       '200':
 *         description: Liste des clients récupérée avec succès.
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
 *                   items:
 *                     type: object
 *                     properties:
 *                       pk_client:
 *                         type: integer
 *                       nom:
 *                         type: string
 *                       prenom:
 *                         type: string
 *       '500':
 *         description: Erreur inattendue lors de la récupération des clients.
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
