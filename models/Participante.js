const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Participante = sequelize.define('Participante', {
    par_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    par_nombre: {
        type: DataTypes.TEXT,
    },
    par_cedula: {
        type: DataTypes.TEXT,
    },
    par_correo: {
        type: DataTypes.TEXT,
    }
}, {
    tableName: 'participante',
    timestamps: false
});

module.exports = Participante;
