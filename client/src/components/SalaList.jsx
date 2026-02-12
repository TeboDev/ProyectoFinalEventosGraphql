import React, { useState } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';

const GET_SALAS = gql`
  query GetSalas {
    salas {
      sal_id
      sal_nombre
      sal_descripcion
      sal_estado
    }
  }
`;

const CREATE_SALA = gql`
  mutation CreateSala($nombre: String!, $descripcion: String, $estado: Boolean) {
    createSala(sal_nombre: $nombre, sal_descripcion: $descripcion, sal_estado: $estado) {
      sal_id
      sal_nombre
      sal_descripcion
      sal_estado
    }
  }
`;

function SalaList() {
    const { loading, error, data } = useQuery(GET_SALAS);
    const [createSala] = useMutation(CREATE_SALA, {
        refetchQueries: [{ query: GET_SALAS }],
    });

    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        estado: true,
    });

    if (loading) return <p>Cargando salas...</p>;
    if (error) return <p>Error al cargar salas: {error.message}</p>;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createSala({
                variables: {
                    nombre: formData.nombre,
                    descripcion: formData.descripcion,
                    estado: formData.estado,
                },
            });
            setFormData({ nombre: '', descripcion: '', estado: true });
            alert('Sala creada exitosamente');
        } catch (err) {
            console.error(err);
            alert('Error al crear sala');
        }
    };

    return (
        <div className="container">
            <div className="page-header">
                <h2>Gestión de Salas</h2>
            </div>

            <div className="form-container">
                <h3>Nueva Sala</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nombre</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.nombre}
                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Descripción</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.descripcion}
                            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>
                            <input
                                type="checkbox"
                                checked={formData.estado}
                                onChange={(e) => setFormData({ ...formData, estado: e.target.checked })}
                            />{' '}
                            Activa
                        </label>
                    </div>
                    <button type="submit" className="btn btn-block">Crear Sala</button>
                </form>
            </div>

            <div className="grid">
                {data.salas && data.salas.map((sala) => (
                    <div key={sala.sal_id} className="card">
                        <h3>{sala.sal_nombre}</h3>
                        <p>{sala.sal_descripcion}</p>
                        <p className={sala.sal_estado ? 'status-active' : 'status-inactive'}>
                            {sala.sal_estado ? 'Disponible' : 'No Disponible'}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default SalaList;
