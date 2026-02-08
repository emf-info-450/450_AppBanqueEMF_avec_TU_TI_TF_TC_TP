import { mysql_pool } from '../../../loaders/mysqldb.js';
import { setTimeout } from "timers/promises";
import { v4 as uuidv4 } from 'uuid';

export default async (req, res) => {

    // Obtenir les paramètres
    const { iban_source, iban_destination, montant } = req.body;

    // Vérifier le paramètre iban_source
    if (!iban_source || (typeof iban_source !== 'string')) {
        return res.status(406).json({
            success: false,
            message: "L'opération a échoué ! L'iban source fourni n'est pas valable"
        });
    }
    // Vérifier le paramètre iban_destination
    if (!iban_destination || (typeof iban_destination !== 'string')) {
        return res.status(406).json({
            success: false,
            message: "L'opération a échoué ! L'iban destination fourni n'est pas valable"
        });
    }
    // Vérifier qu'ils sont différents !
    if (iban_source == iban_destination) {
        return res.status(406).json({
            success: false,
            message: "L'opération a échoué ! L'iban source et destination doivent être différents !!"
        });
    }

    // Vérifier le paramètre montant
    if (!montant || (typeof montant !== 'number') || (montant < 0)) {
        return res.status(406).json({
            success: false,
            message: "L'opération a échoué ! Le montant doit être fourni et doit être positif !"
        });
    }

    // Pour distinguer entre les appels de multiples clients sur la console
    const uuidUnique = uuidv4();

    // Obtenir une connection du pool et toujours utiliser celle-là !!!
    const dbConnexion = await mysql_pool.getConnection();

    // Protéger l'ensemble des requêtes de cette transaction
    try {

        await dbConnexion.query("SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ"); // Le défault MySQL

        // Débuter une nouvelle transaction
        await dbConnexion.beginTransaction();

        // Verrouillage de ces comptes...
        await dbConnexion.query("SELECT pk_compte FROM t_comptes WHERE iban IN (?, ?) FOR UPDATE", [iban_source, iban_destination]);

        // Mettre à jour les soldes des deux comptes
        const [resultUpdate1] = await dbConnexion.query(`UPDATE t_comptes SET solde = solde - ? WHERE (iban = ?) AND (est_ferme = 0)`, [montant, iban_source]);
        const [resultUpdate2] = await dbConnexion.query(`UPDATE t_comptes SET solde = solde + ? WHERE (iban = ?) AND (est_ferme = 0)`, [montant, iban_destination]);
        const majReussie = (resultUpdate1.affectedRows === 1) && (resultUpdate2.affectedRows === 1);
        if (!majReussie) {
            throw new Error("L'opération a échoué ! Les comptes n'ont pas pu être mis à jour car il n'existent pas ou sont fermés !");
        }

        // Ajouter une écriture expliquant ce qui s'est passé
        const [resultInsert] = await dbConnexion.query(
            `INSERT INTO t_mouvements (fk_compte_source, fk_compte_destination, quand, montant, quoi) VALUES ( (SELECT pk_compte FROM t_comptes WHERE iban = ?), (SELECT pk_compte FROM t_comptes WHERE iban = ?), CURRENT_TIMESTAMP(), ?, 'Virement')`,
            [iban_source, iban_destination, montant]);
        if (resultInsert.affectedRows !== 1) {
            throw new Error("L'opération a échoué ! L'ajout d'une écriture à l'historique des mouvements sur ce compte a échoué !");
        }

        // Tout s'est bien passé => on COMMIT tout ça !
        await dbConnexion.commit();

    } catch (err) {

        // Aïe, une exception ! Tout ne s'est PAS bien passé => on ROLLBACK tout ça !
        await dbConnexion.rollback();

        return res.status(500).json({
            success: false,
            message: err.message    // On récupère le texte de l'exception
        });

    } finally {
        dbConnexion.release(); // Très important !
    }

    return res.status(200).json({
        success: true,
        message: 'Virement effectué avec succès !'
    });

};

/**
 * @swagger
 * /api/banque/compte/virement:
 *   post:
 *     tags:
 *       - Comptes
 *     summary: Réalise un virement entre deux comptes bancaires.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - iban_source
 *               - iban_destination
 *               - montant
 *             properties:
 *               iban_source:
 *                 type: string
 *                 description: IBAN du compte à débiter.
 *               iban_destination:
 *                 type: string
 *                 description: IBAN du compte à créditer.
 *               montant:
 *                 type: number
 *                 format: double
 *                 minimum: 0
 *                 description: Montant à transférer (positif).
 *     responses:
 *       '200':
 *         description: Virement effectué avec succès.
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
 *         description: Erreur inattendue lors du virement.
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
