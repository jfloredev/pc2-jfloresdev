import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Subject } from "../types";
import { apiService } from "../services/apiService";
import "./Subjects.css";

const Subjects: React.FC = () => {
  const { selectedStudent, logout } = useAuth();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        if (selectedStudent) {
          // Si hay estudiante seleccionado, cargar sus materias
          const response = await apiService.getStudentSubjects(
            selectedStudent.id.toString()
          );
          setSubjects(response.data);
        } else {
          // Si no hay estudiante, cargar todas las materias
          const response = await apiService.getSubjects();
          setSubjects(response.data);
        }
      } catch (err) {
        setError("Error al cargar las materias");
        console.error("Error loading subjects:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [selectedStudent]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleBackToStudents = () => {
    navigate("/students");
  };

  const getTotalCredits = (): number => {
    return subjects.reduce((total, subject) => total + subject.credits, 0);
  };

  if (loading) {
    return (
      <div className="subjects-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Cargando materias...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="subjects-container">
      <header className="subjects-header">
        <div className="header-left">
          <div className="navigation-buttons">
            <button onClick={() => navigate("/dashboard")} className="nav-button">
              ← Dashboard
            </button>
            {selectedStudent && (
              <button onClick={handleBackToStudents} className="nav-button">
                Estudiantes
              </button>
            )}
          </div>
          <div className="header-info">
            <h1>
              {selectedStudent 
                ? `Materias de ${selectedStudent.name}` 
                : 'Todas las Materias'
              }
            </h1>
            <p>
              Total de materias: {subjects.length} | Total de créditos:{" "}
              {getTotalCredits()}
            </p>
          </div>
        </div>
        <div className="header-actions">
          {selectedStudent && (
            <button
              onClick={() => navigate("/attendances")}
              className="action-button attendances-button"
            >
              Ver Asistencias
            </button>
          )}
          <button onClick={handleLogout} className="logout-button">
            Cerrar Sesión
          </button>
        </div>
      </header>

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="retry-button"
          >
            Reintentar
          </button>
        </div>
      )}

      <div className="subjects-content">
        {subjects.length === 0 ? (
          <div className="no-subjects">
            <div className="no-subjects-icon">📚</div>
            <h2>No hay materias registradas</h2>
            <p>Este estudiante no tiene materias asignadas en el sistema.</p>
          </div>
        ) : (
          <>
            <div className="subjects-summary">
              <div className="summary-card">
                <div className="summary-icon">📊</div>
                <div className="summary-info">
                  <h3>Resumen Académico</h3>
                  <div className="summary-stats">
                    <div className="stat">
                      <span className="stat-number">{subjects.length}</span>
                      <span className="stat-label">Materias</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">{getTotalCredits()}</span>
                      <span className="stat-label">Créditos</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">
                        {Math.round(
                          (getTotalCredits() / subjects.length) * 10
                        ) / 10}
                      </span>
                      <span className="stat-label">Promedio créditos</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="subjects-header">
              <h2>Mis Materias</h2>
              <div className="subject-actions">
                <Link to="/enrollments/create" className="button primary">
                  Matricularme en más materias
                </Link>
                <Link to="/subjects/create" className="button secondary">
                  Crear Nueva Materia
                </Link>
              </div>
            </div>

            <div className="subjects-grid">
              {subjects.map((subject) => (
                <div key={subject.id} className="subject-card">
                  <div className="subject-header">
                    <h3>{subject.name}</h3>
                    <span className="subject-code">{subject.code}</span>
                  </div>

                  <div className="subject-body">
                    <div className="subject-info">
                      <div className="info-item">
                        <span className="info-label">Créditos:</span>
                        <span className="info-value">{subject.credits}</span>
                      </div>

                      {subject.teacher_name && (
                        <div className="info-item">
                          <span className="info-label">Profesor:</span>
                          <span className="info-value">
                            {subject.teacher_name}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="subject-footer">
                    <Link
                      to={`/subjects/${subject.id}`}
                      className="view-details-button"
                    >
                      Ver Detalles
                    </Link>
                    <button
                      className="view-attendances-button"
                      onClick={() =>
                        navigate(`/attendances?subject=${subject.id}`)
                      }
                    >
                      Ver Asistencias
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Subjects;
