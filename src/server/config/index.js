import { config } from 'dotenv';
export { default as swaggerConfig } from './swagger.config.js';

// Check which version of environment file we should load (PRODUCTION / DEVELOPMENT / TESTS)
const rawNodeEnv = (process.env.NODE_ENV || '').toUpperCase();
const envFileToUse = (() => {
    switch (rawNodeEnv) {
        case 'PRODUCTION':
            return '.env.production';
        case 'TEST':
        case 'tests_integration':
            return '.env.tests_integration';
        case 'TESTS_FONCTIONNELS':
            return '.env.tests_fonctionnels';
        default:
            return '.env.development';
    }
})();

// Load environment file
config({ path: envFileToUse });

// Import them here
const {
    NODEJS_SERVER_PORT,
    PUBLIC_HTML_LOCATION,
    API_BASE_URL,
    API_SWAGGER_DOC_URL,
    MYSQL_DB_HOST,
    MYSQL_DB_PORT,
    MYSQL_DB_NAME,
    MYSQL_DB_USER,
    MYSQL_DB_PASSWORD,
    MYSQL_DB_CONNECTION_LIMIT,
    MYSQL_DB_QUEUE_LIMIT,
    MYSQL_DB_ENABLE_KEEPALIVE,
    MYSQL_DB_ENABLE_MULTILINE_STATEMENTS
} = process.env;

// ################################################################
// # NodeJS
// ################################################################

// Le N° de port sur lequel démarrer NodeJS
export const CONFIG_NODEJS_SERVER_PORT = parseInt(NODEJS_SERVER_PORT) || 3000;

// Où se trouve la partie statique de l'application cliente ?
export const CONFIG_PUBLIC_HTML_LOCATION = PUBLIC_HTML_LOCATION || 'src/public';

// Chemin de base par rapport à l'application pour atteindre ses API
export const CONFIG_API_BASE_URL = API_BASE_URL || '/api';

// ################################################################
// # Swagger
// ################################################################

export const CONFIG_API_SWAGGER_DOC_URL = API_SWAGGER_DOC_URL;

// ################################################################
// # MySQL
// ################################################################

export const CONFIG_MYSQL_DB_HOST = MYSQL_DB_HOST || 'localhost';
export const CONFIG_MYSQL_DB_PORT = parseInt(MYSQL_DB_PORT) || 3306;
export const CONFIG_MYSQL_DB_NAME = MYSQL_DB_NAME;
export const CONFIG_MYSQL_DB_USER = MYSQL_DB_USER;
export const CONFIG_MYSQL_DB_PASSWORD = MYSQL_DB_PASSWORD;
export const CONFIG_MYSQL_DB_CONNECTION_LIMIT = parseInt(MYSQL_DB_CONNECTION_LIMIT) || 10;
export const CONFIG_MYSQL_DB_QUEUE_LIMIT = parseInt(MYSQL_DB_QUEUE_LIMIT) || 0;
export const CONFIG_MYSQL_DB_ENABLE_KEEPALIVE = MYSQL_DB_ENABLE_KEEPALIVE || true;
export const CONFIG_MYSQL_DB_ENABLE_MULTILINE_STATEMENTS = MYSQL_DB_ENABLE_MULTILINE_STATEMENTS || false;
