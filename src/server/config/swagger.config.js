const isInProductionMode = process.env.NODE_ENV == 'PRODUCTION';

const swaggerMyJSFilesToScanPathPrefix = isInProductionMode ? '/emfbanque' : 'src';

export default {
    swaggerDefinition: {
        openapi: '3.0.0',
        info: {
            title: 'API pour EMF Banque',
            version: '1.0.0',
            description: 'Documentation des APIs RESTFul de cette application "Banque EMF" réalisée avec Node.js, Express et MySQL.',
            license: {
                name: 'NO rights reserved, NO © copyrights, Released under the WTFPL',
                url: 'https://fr.wikipedia.org/wiki/WTFPL',
            },
            contact: {
                name: 'Paul Friedli',
                url: 'https://github.com/paul-friedli',
                email: 'paul.friedli@edufr.ch',
            },
        },
        basePath: '/api',
        servers: [
            {
                url: 'http://localhost:3000',
            },
        ],
    },
    tags: [
        {
            name: 'Banque EMF',
            description: 'API RESTFul pour l\'application "Banque EMF"',
        },
    ],
    apis: [
        `${swaggerMyJSFilesToScanPathPrefix}/server/api/controllers/banque/*.js`,
        `${swaggerMyJSFilesToScanPathPrefix}/server/api/controllers/version/*.js`,
    ],
};
