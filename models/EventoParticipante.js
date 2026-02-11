const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EventoParticipante = sequelize.define('EventoParticipante', {
    eve_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: 'evento',
            key: 'eve_id'
        }
    },
    par_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: 'participante',
            key: 'par_id'
        }
    },
    evepar_cantidad: {
        type: DataTypes.DECIMAL(8, 2),
    }
}, {
    tableName: 'evento_participante',
    timestamps: false
});

module.exports = EventoParticipante;
