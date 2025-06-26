import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Attendance, Subject } from '../types';
import { apiService } from '../services/apiService';
import './Attendances.css';

const Attendances: React.FC = () => {
  const { selectedStudent, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!selectedStudent) {
      navigate('/students');
      return;
    }
    
    // Verificar si hay un subject ID en la query string
    const searchParams = new URLSearchParams(location.search);
    const subjectId = searchParams.get('subject');
    if (subjectId) {
      setSelectedSubject(subjectId);
    }
    
    const loadDataAsync = async () => {
      if (!selectedStudent) return;

      try {
        setLoading(true);
        setError('');

        // Usar la API key: 4572e53c786a3178bc7b89784aedc73a
        const [attendancesResponse, subjectsResponse] = await Promise.all([
          apiService.getAttendances(selectedStudent.id.toString()),
          apiService.getStudentSubjects(selectedStudent.id.toString())
        ]);
        setAttendances(attendancesResponse.data);
        setSubjects(subjectsResponse.data);

      } catch (err) {
        setError('Error al cargar las asistencias');
        console.error('Error loading attendances:', err);
      } finally {
        setLoading(false);
      }
    };
    
    loadDataAsync();
  }, [selectedStudent, navigate, location.search]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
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

  const getFilteredAttendances = (): Attendance[] => {
    if (selectedSubject === 'all') {
      return attendances;
    }
    return attendances.filter(attendance => attendance.subject_id === selectedSubject);
  };

  const getAttendanceStats = () => {
    const filtered = getFilteredAttendances();
    const total = filtered.length;
    const present = filtered.filter(a => a.status === 'present').length;
    const absent = filtered.filter(a => a.status === 'absent').length;
    const late = filtered.filter(a => a.status === 'late').length;
    const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 0;

    return { total, present, absent, late, attendanceRate };
  };

  if (!selectedStudent) {
    return null;
  }

  if (loading) {
    return (
      <div className="attendances-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Cargando asistencias...</p>
        </div>
      </div>
    );
  }

  const stats = getAttendanceStats();
  const filteredAttendances = getFilteredAttendances();

  return (
    <div className="attendances-container">
      <header className="attendances-header">
        <div className="header-left">
          <div className="navigation-buttons">
            <button onClick={handleBackToStudents} className="nav-button">
              ← Estudiantes
            </button>
            <button onClick={handleBackToDashboard} className="nav-button">
              Dashboard
            </button>
          </div>
          <div className="header-info">
            <h1>Asistencias de {selectedStudent.name}</h1>
            <p>Total de registros: {attendances.length}</p>
          </div>
        </div>
        <div className="header-actions">
          <button 
            onClick={() => navigate('/subjects')} 
            className="action-button subjects-button"
          >
            Ver Materias
          </button>
          <button onClick={handleLogout} className="logout-button">
            Cerrar Sesión
          </button>
        </div>
      </header>

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-button">
            Reintentar
          </button>
        </div>
      )}

      <div className="attendances-content">
        {/* Filtros */}
        <div className="filters-section">
          <div className="filter-group">
            <label htmlFor="subject-filter">Filtrar por materia:</label>
            <select
              id="subject-filter"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="subject-filter"
            >
              <option value="all">Todas las materias</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name} ({subject.code})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="stats-section">
          <h2>
            Estadísticas de Asistencia
            {selectedSubject !== 'all' && (
              <span className="subject-name">
                - {getSubjectName(selectedSubject)}
              </span>
            )}
          </h2>
          <div className="stats-grid">
            <div className="stat-card total">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <span className="stat-number">{stats.total}</span>
                <span className="stat-label">Total</span>
              </div>
            </div>
            <div className="stat-card present">
              <div className="stat-icon">✅</div>
              <div className="stat-info">
                <span className="stat-number">{stats.present}</span>
                <span className="stat-label">Presente</span>
              </div>
            </div>
            <div className="stat-card absent">
              <div className="stat-icon">❌</div>
              <div className="stat-info">
                <span className="stat-number">{stats.absent}</span>
                <span className="stat-label">Ausente</span>
              </div>
            </div>
            <div className="stat-card late">
              <div className="stat-icon">⏰</div>
              <div className="stat-info">
                <span className="stat-number">{stats.late}</span>
                <span className="stat-label">Tardanza</span>
              </div>
            </div>
            <div className="stat-card rate">
              <div className="stat-icon">📈</div>
              <div className="stat-info">
                <span className="stat-number">{stats.attendanceRate}%</span>
                <span className="stat-label">Asistencia</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de asistencias */}
        <div className="attendances-list-section">
          <h2>Registro de Asistencias</h2>
          {filteredAttendances.length === 0 ? (
            <div className="no-attendances">
              <div className="no-attendances-icon">📅</div>
              <h3>No hay registros de asistencia</h3>
              <p>
                {selectedSubject === 'all' 
                  ? 'Este estudiante no tiene registros de asistencia.'
                  : 'No hay registros para la materia seleccionada.'
                }
              </p>
            </div>
          ) : (
            <div className="attendances-list">
              {filteredAttendances
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map((attendance) => (
                  <div key={attendance.id} className={`attendance-item ${attendance.status}`}>
                    <div className="attendance-main">
                      <div className="attendance-info">
                        <span className="subject-name">
                          {getSubjectName(attendance.subject_id)}
                        </span>
                        <span className="attendance-date">
                          {new Date(attendance.date).toLocaleDateString('es-ES', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className={`attendance-status ${attendance.status}`}>
                        {getAttendanceStatusText(attendance.status)}
                      </div>
                    </div>
                    {attendance.notes && (
                      <div className="attendance-notes">
                        <strong>Notas:</strong> {attendance.notes}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Attendances;
