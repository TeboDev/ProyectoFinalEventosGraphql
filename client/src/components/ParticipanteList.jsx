import React, { useState } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';

const GET_PARTICIPANTES = gql`
  query GetParticipantes {
    participantes {
      par_id
      par_nombre
      par_cedula
      par_correo
    }
  }
`;

const CREATE_PARTICIPANTE = gql`
  mutation CreateParticipante($nombre: String!, $cedula: String!, $correo: String!) {
    createParticipante(par_nombre: $nombre, par_cedula: $cedula, par_correo: $correo) {
      par_id
      par_nombre
      par_cedula
      par_correo
    }
  }
`;

function ParticipanteList() {
    const { loading, error, data } = useQuery(GET_PARTICIPANTES);
    const [createParticipante] = useMutation(CREATE_PARTICIPANTE, {
        refetchQueries: [{ query: GET_PARTICIPANTES }],
    });

    const [formData, setFormData] = useState({
        nombre: '',
        cedula: '',
        correo: '',
    });

    if (loading) return <p>Cargando participantes...</p>;
    if (error) return <p>Error: {error.message}</p>;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createParticipante({
                variables: { ...formData },
            });
            setFormData({ nombre: '', cedula: '', correo: '' });
            alert('Participante registrado');
        } catch (err) {
            console.error(err);
            alert('Error al registrar participante');
        }
    };

    return (
        <div className="container">
            <div className="page-header">
                <h2>Participantes</h2>
            </div>

            <div className="form-container">
                <h3>Registrar Participante</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nombre Completo</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.nombre}
                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Cédula</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.cedula}
                            onChange={(e) => setFormData({ ...formData, cedula: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Correo Electrónico</label>
                        <input
                            type="email"
                            className="form-control"
                            value={formData.correo}
                            onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-block">Registrar</button>
                </form>
            </div>

            <div className="grid">
                {data.participantes && data.participantes.map((participante) => (
                    <div key={participante.par_id} className="card">
                        <h3>{participante.par_nombre}</h3>
                        <p><strong>Cédula:</strong> {participante.par_cedula}</p>
                        <p><strong>Correo:</strong> {participante.par_correo}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ParticipanteList;
