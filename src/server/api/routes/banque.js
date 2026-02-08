import { Router } from 'express';
import { comptesListe, compteDetailsEtMouvements, compteVerserMontant, compteRetirerMontant, compteCreer, compteFermer, compteVirement, clientsListe, clientCreer } from '../controllers/banque/index.js';

const router = Router();

// Banque
router.get('/comptes', comptesListe);
router.get('/compte/:iban', compteDetailsEtMouvements);
router.post('/compte/verser', compteVerserMontant);
router.post('/compte/retirer', compteRetirerMontant);
router.post('/compte/creer', compteCreer);
router.delete('/compte/fermer', compteFermer);
router.get('/clients', clientsListe);
router.post('/client/creer', clientCreer);
router.post('/compte/virement', compteVirement);

export default router;
