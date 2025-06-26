import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Subject, Attendance } from '../types';
import { apiService } from '../services/apiService';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { selectedStudent, logout } = useAuth();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [recentAttendances, setRecentAttendances] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      if (!selectedStudent) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');

        // Usar la API key: 4572e53c786a3178bc7b89784aedc73a
        const [subjectsResponse, attendancesResponse] = await Promise.all([
          apiService.getStudentSubjects(selectedStudent.id.toString()),
          apiService.getAttendances(selectedStudent.id.toString())
        ]);
        setSubjects(subjectsResponse.data);
        setRecentAttendances(attendancesResponse.data.slice(0, 5));

      } catch (err) {
        setError('Error al cargar los datos del dashboard');
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, [selectedStudent, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleBackToStudents = () => {
    navigate('/students');
  };

  const getSubjectName = (subjectId: string): string => {
    const subject = subjects.find(s => s.id.toString() === subjectId);
    return subject ? subject.name : 'Materia desconocida';
  };

  const getAttendanceStatusText = (status: string): string => {
    switch (status) {
      case 'present': return 'Presente';
      case 'absent': return 'Ausente';
      case 'late': return 'Tardanza';
      default: return status;
    }
  };

  if (!selectedStudent) {
    return (
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div className="header-left">
            <h1>Dashboard General</h1>
          </div>
          <button onClick={handleLogout} className="logout-button">
            Cerrar Sesión
          </button>
        </header>

        <div className="dashboard-content">
          {/* Mensaje para seleccionar estudiante */}
          <div className="no-student-message">
            <h2>Bienvenido al Sistema de Gestión Estudiantil</h2>
            <p>Para ver el dashboard completo, selecciona un estudiante desde la lista.</p>
            <button 
              onClick={() => navigate('/students')} 
              className="select-student-button"
            >
              Seleccionar Estudiante
            </button>
          </div>

          {/* Acciones rápidas sin estudiante */}
          <div className="quick-actions">
            <h2>Acciones Disponibles</h2>
            <div className="actions-grid">
              <Link to="/students" className="action-card">
                <div className="action-icon">👥</div>
                <h3>Estudiantes</h3>
                <p>Ver y gestionar estudiantes</p>
              </Link>
              <Link to="/students/create" className="action-card">
                <div className="action-icon">👤</div>
                <h3>Crear Estudiante</h3>
                <p>Agregar nuevo estudiante</p>
              </Link>
              <Link to="/teachers" className="action-card">
                <div className="action-icon">👨‍🏫</div>
                <h3>Profesores</h3>
                <p>Ver lista de profesores</p>
              </Link>
              <Link to="/teachers/create" className="action-card">
                <div className="action-icon">👩‍🏫</div>
                <h3>Crear Profesor</h3>
                <p>Agregar nuevo profesor</p>
              </Link>
              <Link to="/subjects" className="action-card">
                <div className="action-icon">📚</div>
                <h3>Materias</h3>
                <p>Ver todas las materias</p>
              </Link>
              <Link to="/subjects/create" className="action-card">
                <div className="action-icon">➕</div>
                <h3>Crear Materia</h3>
                <p>Agregar nueva materia</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Cargando información del estudiante...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <button onClick={handleBackToStudents} className="back-button">
            ← Volver a Estudiantes
          </button>
          <h1>Dashboard - {selectedStudent.name}</h1>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Cerrar Sesión
        </button>
      </header>

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-button">
            Reintentar
          </button>
        </div>
      )}

      <div className="dashboard-content">
        {/* Acciones rápidas */}
        <div className="quick-actions">
          <h2>Acciones Rápidas</h2>
          <div className="actions-grid">
            <Link to="/subjects" className="action-card">
              <div className="action-icon">📚</div>
              <h3>Mis Materias</h3>
              <p>Ver materias matriculadas</p>
            </Link>
            <Link to="/enrollments/create" className="action-card">
              <div className="action-icon">✏️</div>
              <h3>Matricularme</h3>
              <p>Inscribirme en nuevas materias</p>
            </Link>
            <Link to="/attendances" className="action-card">
              <div className="action-icon">📋</div>
              <h3>Asistencias</h3>
              <p>Ver mi registro de asistencias</p>
            </Link>
            <Link to="/subjects/create" className="action-card">
              <div className="action-icon">➕</div>
              <h3>Crear Materia</h3>
              <p>Agregar nueva materia al sistema</p>
            </Link>
            <Link to="/teachers" className="action-card">
              <div className="action-icon">👨‍🏫</div>
              <h3>Profesores</h3>
              <p>Ver lista de profesores</p>
            </Link>
            <Link to="/students" className="action-card">
              <div className="action-icon">👥</div>
              <h3>Estudiantes</h3>
              <p>Cambiar estudiante activo</p>
            </Link>
          </div>
        </div>

        {/* Información del estudiante */}
        <div className="student-summary">
          <h2>Información del Estudiante</h2>
          <div className="student-details">
            <div className="detail-item">
              <strong>Nombre:</strong> {selectedStudent.name}
            </div>
            <div className="detail-item">
              <strong>Email:</strong> {selectedStudent.email}
            </div>
            {selectedStudent.phone && (
              <div className="detail-item">
                <strong>Teléfono:</strong> {selectedStudent.phone}
              </div>
            )}
            <div className="detail-item">
              <strong>Fecha de inscripción:</strong>{' '}
              {new Date(selectedStudent.admission_date).toLocaleDateString()}
            </div>
            <div className="detail-item">
              <strong>Estado:</strong>{' '}
              <span className={`status ${selectedStudent.status}`}>
                {selectedStudent.status === 'active' ? 'Activo' : 'Inactivo'}
              </span>
            </div>
          </div>
        </div>

        {/* Navegación rápida */}
        <div className="quick-navigation">
          <h2>Navegación</h2>
          <div className="nav-buttons">
            <button 
              onClick={() => navigate('/subjects')}
              className="nav-button subjects"
            >
              <span className="icon">📚</span>
              <span>Mis Materias</span>
              <span className="count">{subjects.length}</span>
            </button>
            <button 
              onClick={() => navigate('/attendances')}
              className="nav-button attendances"
            >
              <span className="icon">📅</span>
              <span>Asistencias</span>
              <span className="count">{recentAttendances.length}</span>
            </button>
            <button 
              onClick={() => navigate('/enrollments/create')}
              className="nav-button enrollment"
            >
              <span className="icon">📝</span>
              <span>Matricularme</span>
              <span className="count">+</span>
            </button>
            <button 
              onClick={() => navigate('/subjects/create')}
              className="nav-button create-subject"
            >
              <span className="icon">➕</span>
              <span>Crear Materia</span>
              <span className="count">+</span>
            </button>
            <button 
              onClick={() => navigate('/teachers')}
              className="nav-button teachers"
            >
              <span className="icon">👨‍🏫</span>
              <span>Profesores</span>
              <span className="count">📋</span>
            </button>
            <button 
              onClick={() => navigate('/students')}
              className="nav-button students"
            >
              <span className="icon">👥</span>
              <span>Estudiantes</span>
              <span className="count">📋</span>
            </button>
          </div>
        </div>

        {/* Resumen de materias */}
        <div className="subjects-summary">
          <h2>Materias Inscritas</h2>
          <div className="subjects-grid">
            {subjects.length === 0 ? (
              <p className="no-data">No hay materias registradas</p>
            ) : (
              subjects.map((subject) => (
                <div key={subject.id} className="subject-card">
                  <h3>{subject.name}</h3>
                  <p className="subject-code">{subject.code}</p>
                  <p className="subject-credits">{subject.credits} créditos</p>
                  {subject.teacher_name && (
                    <p className="subject-teacher">Prof: {subject.teacher_name}</p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Asistencias recientes */}
        <div className="recent-attendances">
          <h2>Asistencias Recientes</h2>
          <div className="attendances-list">
            {recentAttendances.length === 0 ? (
              <p className="no-data">No hay registros de asistencia</p>
            ) : (
              recentAttendances.map((attendance) => (
                <div key={attendance.id} className="attendance-item">
                  <div className="attendance-info">
                    <span className="subject-name">
                      {getSubjectName(attendance.subject_id)}
                    </span>
                    <span className="attendance-date">
                      {new Date(attendance.date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className={`attendance-status ${attendance.status}`}>
                    {getAttendanceStatusText(attendance.status)}
                  </div>
                  {attendance.notes && (
                    <div className="attendance-notes">{attendance.notes}</div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
