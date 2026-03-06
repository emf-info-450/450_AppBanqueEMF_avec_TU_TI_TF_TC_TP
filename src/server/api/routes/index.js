import { Router } from 'express';
import swaggerJSDoc from 'swagger-jsdoc';
import { serve, setup } from 'swagger-ui-express';
import { CONFIG_API_SWAGGER_DOC_URL, swaggerConfig } from '../../config/index.js';
import routerBanque from './banque.js';
import routerVersion from './version.js';

const router = Router();

// Swagger
const specDoc = swaggerJSDoc(swaggerConfig);
router.use(CONFIG_API_SWAGGER_DOC_URL, serve);
router.get(CONFIG_API_SWAGGER_DOC_URL, setup(specDoc, { explorer: true }));

// Banque
router.use('/banque', routerBanque);
router.use('/version', routerVersion);

export default router;
