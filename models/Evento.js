const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Evento = sequelize.define('Evento', {
    eve_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    sal_id: {
        type: DataTypes.INTEGER,
        // Foreign key reference will be handled in associations
    },
    eve_nombre: {
        type: DataTypes.TEXT,
    },
    eve_costo: {
        type: DataTypes.DECIMAL(8, 2),
    }
}, {
    tableName: 'evento',
    timestamps: false
});

module.exports = Evento;
