import React, { useState } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';

const GET_DATA = gql`
  query GetData {
    eventos {
      eve_id
      eve_nombre
      eve_costo
      sal_id
    }
    salas {
      sal_id
      sal_nombre
    }
  }
`;

const CREATE_EVENTO = gql`
  mutation CreateEvento($nombre: String!, $costo: Float!, $salaId: Int!) {
    createEvento(eve_nombre: $nombre, eve_costo: $costo, sal_id: $salaId) {
      eve_id
      eve_nombre
      eve_costo
      sal_id
    }
  }
`;

function EventoList() {
    const { loading, error, data } = useQuery(GET_DATA);
    const [createEvento] = useMutation(CREATE_EVENTO, {
        refetchQueries: [{ query: GET_DATA }],
    });

    const [formData, setFormData] = useState({
        nombre: '',
        costo: '',
        salaId: '',
    });

    if (loading) return <p>Cargando eventos...</p>;
    if (error) return <p>Error: {error.message}</p>;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createEvento({
                variables: {
                    nombre: formData.nombre,
                    costo: parseFloat(formData.costo),
                    salaId: parseInt(formData.salaId),
                },
            });
            setFormData({ nombre: '', costo: '', salaId: '' });
            alert('Evento creado exitosamente');
        } catch (err) {
            console.error(err);
            alert('Error al crear evento');
        }
    };

    return (
        <div className="container">
            <div className="page-header">
                <h2>Gestión de Eventos</h2>
            </div>

            <div className="form-container">
                <h3>Nuevo Evento</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nombre del Evento</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.nombre}
                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Costo</label>
                        <input
                            type="number"
                            step="0.01"
                            className="form-control"
                            value={formData.costo}
                            onChange={(e) => setFormData({ ...formData, costo: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Sala</label>
                        <select
                            className="form-control"
                            value={formData.salaId}
                            onChange={(e) => setFormData({ ...formData, salaId: e.target.value })}
                            required
                        >
                            <option value="">Seleccione una sala</option>
                            {data.salas && data.salas.map(sala => (
                                <option key={sala.sal_id} value={sala.sal_id}>
                                    {sala.sal_nombre}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button type="submit" className="btn btn-block">Crear Evento</button>
                </form>
            </div>

            <div className="grid">
                {data.eventos && data.eventos.map((evento) => (
                    <div key={evento.eve_id} className="card">
                        <h3>{evento.eve_nombre}</h3>
                        <p><strong>Costo:</strong> ${evento.eve_costo}</p>
                        <p><strong>Sala ID:</strong> {evento.sal_id}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default EventoList;
