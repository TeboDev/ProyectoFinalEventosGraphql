import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">EventosApp</Link>
            </div>
            <div className="navbar-links">
                <Link to="/salas">Salas</Link>
                <Link to="/eventos">Eventos</Link>
                <Link to="/participantes">Participantes</Link>
                <Link to="/inscripciones">Inscripciones</Link>
            </div>
        </nav>
    );
}

export default Navbar;
