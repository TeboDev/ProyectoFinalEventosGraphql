const sequelize = require('../config/database');
const Sala = require('./Sala');
const Evento = require('./Evento');
const Participante = require('./Participante');
const EventoParticipante = require('./EventoParticipante');

// Define associations
Sala.hasMany(Evento, { foreignKey: 'sal_id', as: 'eventos' });
Evento.belongsTo(Sala, { foreignKey: 'sal_id', as: 'sala' });

Evento.belongsToMany(Participante, {
    through: EventoParticipante,
    foreignKey: 'eve_id',
    otherKey: 'par_id',
    as: 'participantes'
});

Participante.belongsToMany(Evento, {
    through: EventoParticipante,
    foreignKey: 'par_id',
    otherKey: 'eve_id',
    as: 'eventos'
});

module.exports = {
    sequelize,
    Sala,
    Evento,
    Participante,
    EventoParticipante
};
