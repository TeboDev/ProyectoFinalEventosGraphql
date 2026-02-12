import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SalaList from './components/SalaList';
import EventoList from './components/EventoList';
import ParticipanteList from './components/ParticipanteList';
import InscripcionEvento from './components/InscripcionEvento';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={
          <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
              Bienvenido al Sistema de Eventos
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>
              Gestiona tus salas, eventos y participantes con estilo y facilidad.
            </p>
          </div>
        } />
        <Route path="/salas" element={<SalaList />} />
        <Route path="/eventos" element={<EventoList />} />
        <Route path="/participantes" element={<ParticipanteList />} />
        <Route path="/inscripciones" element={<InscripcionEvento />} />
      </Routes>
    </div>
  );
}

export default App;
