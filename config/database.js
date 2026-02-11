const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('eventos_db', 'postgres', 'postgres', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false, // set to console.log to see the raw SQL queries
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
});

module.exports = sequelize;
