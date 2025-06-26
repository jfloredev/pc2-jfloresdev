import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { isAuthenticated, apiKey, selectedStudent, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return null; // No mostrar navbar si no está autenticado
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>Sistema de Gestión</h1>
        {selectedStudent && (
          <span className="student-name">
            Estudiante: {selectedStudent.name}
          </span>
        )}
      </div>

      <div className="navbar-links">
        <Link to="/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/students" className="nav-link">Estudiantes</Link>
        <Link to="/teachers" className="nav-link">Profesores</Link>
        <Link to="/subjects/create" className="nav-link">Crear Materia</Link>
        {selectedStudent && (
          <>
            <Link to="/subjects" className="nav-link">Mis Materias</Link>
            <Link to="/attendances" className="nav-link">Asistencias</Link>
            <Link to="/enrollments/create" className="nav-link">Matricularme</Link>
          </>
        )}
      </div>

      <div className="navbar-auth">
        <div className="api-key-display">
          <span className="api-key-label">API Key: </span>
          <span className="api-key-value">{apiKey}</span>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
