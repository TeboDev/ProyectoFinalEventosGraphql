const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Sala = sequelize.define('Sala', {
    sal_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    sal_nombre: {
        type: DataTypes.TEXT,
    },
    sal_descripcion: {
        type: DataTypes.TEXT,
    },
    sal_estado: {
        type: DataTypes.BOOLEAN,
    }
}, {
    tableName: 'sala',
    timestamps: false
});

module.exports = Sala;
