const pgPromise = require('pg-promise');

const config = {
    host: 'localhost',
    port: 5432,
    database: 'eventos_db',
    user: 'postgres',
    password: 'Crisyromi22',
}

const pgp = pgPromise({});
const db = pgp(config);
exports.db = db;
