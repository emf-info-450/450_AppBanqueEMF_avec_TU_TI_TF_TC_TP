import mysqlPromise from "mysql2/promise.js";

import { CONFIG_MYSQL_DB_HOST, CONFIG_MYSQL_DB_PORT, CONFIG_MYSQL_DB_NAME, CONFIG_MYSQL_DB_USER, CONFIG_MYSQL_DB_PASSWORD, CONFIG_MYSQL_DB_CONNECTION_LIMIT, CONFIG_MYSQL_DB_QUEUE_LIMIT, CONFIG_MYSQL_DB_ENABLE_KEEPALIVE, CONFIG_MYSQL_DB_ENABLE_MULTILINE_STATEMENTS } from '../config/index.js';

export var mysql_pool = null;

export default async () => {

    console.log('[MySQL]');
    console.log('   Création du pool de connections à la BD MySQL...');

    // Création du pool de connexion à la base MySQL
    mysql_pool = mysqlPromise.createPool({
        host: CONFIG_MYSQL_DB_HOST,
        port: CONFIG_MYSQL_DB_PORT,
        user: CONFIG_MYSQL_DB_USER,
        password: CONFIG_MYSQL_DB_PASSWORD,
        database: CONFIG_MYSQL_DB_NAME,
        waitForConnections: true,
        connectionLimit: CONFIG_MYSQL_DB_CONNECTION_LIMIT,
        queueLimit: CONFIG_MYSQL_DB_QUEUE_LIMIT,
        enableKeepAlive: CONFIG_MYSQL_DB_ENABLE_KEEPALIVE,
        keepAliveInitialDelay: 0,
        multipleStatements: CONFIG_MYSQL_DB_ENABLE_MULTILINE_STATEMENTS
    });

    console.log('   => Pool créé, connecté avec succès à la BD MySQL !');
};
