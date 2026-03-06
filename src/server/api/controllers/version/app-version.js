import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PACKAGE_JSON_PATH = path.resolve(__dirname, '../../../../../package.json');

function lireVersionDepuisPackageJson() {
    const packageJson = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, 'utf-8'));
    return packageJson.version;
}

export default async (req, res) => {

    try {
        const version = lireVersionDepuisPackageJson();
        return res.status(200).json({
            success: true,
            message: 'Version de l\'application récupérée avec succès.',
            version,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: `La lecture de la version a échoué avec l'erreur [${err.message}]!`,
            version: null,
        });
    }
};

/**
 * @swagger
 * /api/version:
 *   get:
 *     tags:
 *       - Version
 *     summary: Récupère la version de l'application depuis le package.json.
 *     responses:
 *       '200':
 *         description: Version de l'application récupérée avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Version de l'application récupérée avec succès.
 *                 version:
 *                   type: string
 *                   example: 1.0.2
 *       '500':
 *         description: Erreur inattendue lors de la lecture du package.json.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                 version:
 *                   type: string
 *                   nullable: true
 *                   example: null
 */
