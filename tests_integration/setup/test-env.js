process.env.NODE_ENV = 'test';
import { config } from 'dotenv';
config({ path: '.env.tests_integration' });

import { beforeAll, afterAll } from 'vitest';
import { mysql_pool } from '../../src/server/loaders/mysqldb.js';

beforeAll(async () => {

});

afterAll(async () => {
    if (mysql_pool) {
        await mysql_pool.end();
    }
});
