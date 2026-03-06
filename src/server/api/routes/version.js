import { Router } from 'express';
import routeVersionApplication from '../controllers/version/app-version.js';

const router = Router();

// App version
router.get('/', routeVersionApplication);

export default router;
