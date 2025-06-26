import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { Subject } from '../types';
import './SubjectDetails.css';

interface SubjectDetailsParams {
  id: string;
}

const SubjectDetails: React.FC = () => {
  const { id } = useParams<keyof SubjectDetailsParams>() as SubjectDetailsParams;
  const navigate = useNavigate();
  const [subject, setSubject] = useState<Subject | null>(null);
  const [enrollmentCount, setEnrollmentCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError('');
        
        // Cargar detalles de la materia usando getSubjects y filtrar por ID
        const subjectsResponse = await apiService.getSubjects();
        const foundSubject = subjectsResponse.data.find((s: any) => s.id === parseInt(id));
        
        if (!foundSubject) {
          setError('Materia no encontrada');
          return;
        }
        
        setSubject(foundSubject);
        
        // Intentar obtener información de ocupación
        try {
          const occupancyResponse = await apiService.getSubjectsOccupancy();
          const subjectOccupancy = occupancyResponse.data.find(
            (item: any) => item.subject_id === parseInt(id)
          );
          if (subjectOccupancy) {
            setEnrollmentCount(subjectOccupancy.enrolled_count);
          }
        } catch (err) {
          console.warn("No se pudo cargar la información de ocupación", err);
        }
      } catch (err: any) {
        console.error('Error al cargar detalles de la materia:', err);
        setError('No se pudieron cargar los detalles de la materia');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleEnroll = () => {
    navigate(`/enrollments/create?subject=${id}`);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando detalles de la materia...</p>
      </div>
    );
  }

  if (error || !subject) {
    return (
      <div className="error-container">
        <p>{error || 'No se encontró la materia'}</p>
        <Link to="/subjects" className="button">
          Volver a la lista de materias
        </Link>
      </div>
    );
  }

  return (
    <div className="subject-details-container">
      <div className="subject-header">
        <h1>{subject.name}</h1>
        <div className="subject-code">{subject.code}</div>
      </div>

      <div className="subject-info-grid">
        <div className="info-card">
          <h3>Información General</h3>
          <div className="info-item">
            <span className="label">Créditos:</span>
            <span className="value">{subject.credits}</span>
          </div>
          <div className="info-item">
            <span className="label">Horario:</span>
            <span className="value">{subject.schedule || 'No definido'}</span>
          </div>
          <div className="info-item">
            <span className="label">Profesor:</span>
            <span className="value">{subject.teacher_name || 'Por asignar'}</span>
          </div>
        </div>

        <div className="info-card">
          <h3>Estado de Matriculación</h3>
          <div className="info-item">
            <span className="label">Capacidad:</span>
            <span className="value">{subject.capacity}</span>
          </div>
          <div className="info-item">
            <span className="label">Matriculados:</span>
            <span className="value">{enrollmentCount}</span>
          </div>
          <div className="info-item">
            <span className="label">Disponibles:</span>
            <span className="value">{Math.max(0, subject.capacity - enrollmentCount)}</span>
          </div>
          
          <div className="capacity-bar-container">
            <div 
              className={`capacity-bar ${enrollmentCount >= subject.capacity ? 'full' : ''}`} 
              style={{ width: `${Math.min(100, (enrollmentCount / subject.capacity) * 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {subject.description && (
        <div className="description-section">
          <h3>Descripción</h3>
          <p>{subject.description}</p>
        </div>
      )}

      <div className="actions-container">
        <Link to="/subjects" className="button secondary">
          Volver a la lista
        </Link>
        <button 
          className="button primary"
          onClick={handleEnroll}
          disabled={enrollmentCount >= subject.capacity}
        >
          {enrollmentCount >= subject.capacity 
            ? 'Materia llena' 
            : 'Matricularme en esta materia'}
        </button>
      </div>
    </div>
  );
};

export default SubjectDetails;
