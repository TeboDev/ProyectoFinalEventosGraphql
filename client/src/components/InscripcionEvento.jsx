import React, { useState } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';

const GET_DATA = gql`
  query GetDataForRegistration {
    eventos {
      eve_id
      eve_nombre
    }
    participantes {
      par_id
      par_nombre
      par_cedula
    }
  }
`;

const REGISTER_PARTICIPANT = gql`
  mutation AddParticipanteToEvento($eveId: Int!, $parId: Int!, $cantidad: Int!) {
    addParticipanteToEvento(eve_id: $eveId, par_id: $parId, evepar_cantidad: $cantidad)
  }
`;

function InscripcionEvento() {
    const { loading, error, data } = useQuery(GET_DATA);
    const [registerParticipant] = useMutation(REGISTER_PARTICIPANT);

    const [formData, setFormData] = useState({
        eveId: '',
        parId: '',
        cantidad: 1,
    });

    if (loading) return <p>Cargando datos...</p>;
    if (error) return <p>Error: {error.message}</p>;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.eveId || !formData.parId) {
            alert('Por favor seleccione evento y participante');
            return;
        }

        try {
            const { data } = await registerParticipant({
                variables: {
                    eveId: parseInt(formData.eveId),
                    parId: parseInt(formData.parId),
                    cantidad: parseInt(formData.cantidad),
                },
            });

            if (data.addParticipanteToEvento) {
                alert('Inscripción existosa');
                setFormData({ eveId: '', parId: '', cantidad: 1 });
            } else {
                alert('No se pudo realizar la inscripción');
            }
        } catch (err) {
            console.error(err);
            alert('Error al inscribir: ' + err.message);
        }
    };

    return (
        <div className="container">
            <div className="page-header">
                <h2>Inscripción a Eventos</h2>
            </div>

            <div className="form-container">
                <h3>Registrar Participante en Evento</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Evento</label>
                        <select
                            className="form-control"
                            value={formData.eveId}
                            onChange={(e) => setFormData({ ...formData, eveId: e.target.value })}
                            required
                        >
                            <option value="">Seleccione un evento</option>
                            {data.eventos && data.eventos.map(evento => (
                                <option key={evento.eve_id} value={evento.eve_id}>
                                    {evento.eve_nombre}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Participante</label>
                        <select
                            className="form-control"
                            value={formData.parId}
                            onChange={(e) => setFormData({ ...formData, parId: e.target.value })}
                            required
                        >
                            <option value="">Seleccione un participante</option>
                            {data.participantes && data.participantes.map(participante => (
                                <option key={participante.par_id} value={participante.par_id}>
                                    {participante.par_nombre} ({participante.par_cedula})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Cantidad de Entradas</label>
                        <input
                            type="number"
                            min="1"
                            className="form-control"
                            value={formData.cantidad}
                            onChange={(e) => setFormData({ ...formData, cantidad: e.target.value })}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-block">Inscribir</button>
                </form>
            </div>
        </div>
    );
}

export default InscripcionEvento;
