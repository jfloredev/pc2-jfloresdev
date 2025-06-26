import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Student } from '../types';
import { apiService } from '../services/apiService';
import { useNavigate } from 'react-router-dom';
import './StudentList.css';

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { selectStudent, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Cargar estudiantes desde la API usando la API key: 4572e53c786a3178bc7b89784aedc73a
      const response = await apiService.getStudents();
      setStudents(response.data);
      
    } catch (err) {
      setError('Error al cargar los estudiantes. Por favor intenta de nuevo.');
      console.error('Error loading students:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStudentSelect = (student: Student) => {
    selectStudent(student);
    navigate('/dashboard');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="student-list-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Cargando estudiantes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="student-list-container">
      <header className="header">
        <h1>Lista de Estudiantes</h1>
        <div className="header-buttons">
          <button onClick={() => navigate('/students/create')} className="create-button">
            Crear Estudiante
          </button>
          <button onClick={handleLogout} className="logout-button">
            Cerrar Sesión
          </button>
        </div>
      </header>

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={loadStudents} className="retry-button">
            Reintentar
          </button>
        </div>
      )}

      {!error && (
        <div className="students-grid">
          {students.length === 0 ? (
            <div className="no-students">
              <p>No se encontraron estudiantes.</p>
            </div>
          ) : (
            students.map((student) => (
              <div
                key={student.id}
                className={`student-card ${student.status}`}
                onClick={() => handleStudentSelect(student)}
              >
                <div className="student-info">
                  <h3>{student.name}</h3>
                  <p className="email">{student.email}</p>
                  {student.phone && <p className="phone">{student.phone}</p>}
                  <p className="enrollment-date">
                    Inscrito: {new Date(student.admission_date).toLocaleDateString()}
                  </p>
                </div>
                <div className={`status-badge ${student.status}`}>
                  {student.status === 'active' ? 'Activo' : 'Inactivo'}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <div className="student-count">
        <p>Total de estudiantes: {students.length}</p>
        <p>Activos: {students.filter(s => s.status === 'active').length}</p>
      </div>
    </div>
  );
};

export default StudentList;
