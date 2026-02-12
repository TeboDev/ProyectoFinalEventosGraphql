const { Sala, Evento, Participante, EventoParticipante } = require('../models');

const resolvers = {
    Query: {
        salas: async () => {
            return await Sala.findAll();
        },
        sala: async (_, { id }) => {
            return await Sala.findByPk(id);
        },
        eventos: async () => {
            return await Evento.findAll();
        },
        evento: async (_, { id }) => {
            return await Evento.findByPk(id);
        },
        participantes: async () => {
            return await Participante.findAll();
        },
        participante: async (_, { id }) => {
            return await Participante.findByPk(id);
        },
    },
    Sala: {
        eventos: async (parent) => {
            return await Evento.findAll({ where: { sal_id: parent.sal_id } });
        },
    },
    Evento: {
        participantes: async (parent) => {
            // Using the mixin/association would be cleaner: parent.getParticipantes()
            // provided the instance is a Sequelize instance.
            // Since we are returning POJOs or Sequelize instances, we can try using the association.
            // However, parent might be a plain object if coming from a raw query or similar, 
            // but here it comes from findAll/findByPk so it is a Sequelize instance.

            // To be safe and explicit:
            const evento = await Evento.findByPk(parent.eve_id, {
                include: [{
                    model: Participante,
                    as: 'participantes'
                }]
            });
            return evento ? evento.participantes : [];
        },
    },
    Participante: {
        eventos: async (parent) => {
            const participante = await Participante.findByPk(parent.par_id, {
                include: [{
                    model: Evento,
                    as: 'eventos'
                }]
            });
            return participante ? participante.eventos : [];
        },
    },
    Mutation: {
        createSala: async (_, { sal_nombre, sal_descripcion, sal_estado }) => {
            return await Sala.create({ sal_nombre, sal_descripcion, sal_estado });
        },
        createEvento: async (_, { sal_id, eve_nombre, eve_costo }) => {
            return await Evento.create({ sal_id, eve_nombre, eve_costo });
        },
        createParticipante: async (_, { par_nombre, par_cedula, par_correo }) => {
            return await Participante.create({ par_nombre, par_cedula, par_correo });
        },
        addParticipanteToEvento: async (_, { eve_id, par_id, evepar_cantidad }) => {
            try {
                await EventoParticipante.create({ eve_id, par_id, evepar_cantidad });
                return true;
            } catch (error) {
                console.error(error);
                return false;
            }
        },
    }
};

module.exports = resolvers;
