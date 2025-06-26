import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/apiService';
import { Link } from 'react-router-dom';
import './TeacherList.css';

const TeacherList: React.FC = () => {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadTeachers();
    }
  }, [isAuthenticated]);

  const loadTeachers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await apiService.getTeachers();
      setTeachers(response.data);
    } catch (error) {
      console.error('Error al cargar profesores:', error);
      setError('Error al cargar la lista de profesores. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    loadTeachers();
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando profesores...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-message">
        <p>{error}</p>
        <button onClick={handleRefresh} className="retry-button">
          Intentar de nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="teacher-list-container">
      <h1>Profesores</h1>
      
      <div className="teacher-list">
        {teachers.length === 0 ? (
          <p className="no-data">No hay profesores disponibles.</p>
        ) : (
          <table className="teacher-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Departamento</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher.id} className="teacher-item">
                  <td>{teacher.id}</td>
                  <td>{`${teacher.first_name} ${teacher.last_name}`}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.department || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="teacher-actions">
        <button onClick={handleRefresh} className="refresh-button">
          Actualizar
        </button>
        <Link to="/teachers/create" className="create-button">
          Crear Profesor
        </Link>
      </div>
    </div>
  );
};

export default TeacherList;
