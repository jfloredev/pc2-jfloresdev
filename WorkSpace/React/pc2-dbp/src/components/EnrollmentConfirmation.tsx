import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/apiService';
import './EnrollmentConfirmation.css';

interface EnrollmentConfirmationParams {
  id: string;
}

interface EnrollmentDetails {
  id: number;
  student_id: number;
  subject_id: number;
  enrollment_date: string;
  subject_name?: string;
  subject_code?: string;
  subject_credits?: number;
}

const EnrollmentConfirmation: React.FC = () => {
  const { id } = useParams<keyof EnrollmentConfirmationParams>() as EnrollmentConfirmationParams;
  const navigate = useNavigate();
  const { selectedStudent } = useAuth();
  
  const [enrollment, setEnrollment] = useState<EnrollmentDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!selectedStudent) {
      navigate('/students');
      return;
    }
    
    const loadData = async () => {
      try {
        setLoading(true);
        setError('');
        
        // Obtener todas las matrículas y buscar la específica
        const enrollmentsResponse = await apiService.getEnrollments();
        const foundEnrollment = enrollmentsResponse.data.find((e: any) => e.id === parseInt(id));
        
        if (!foundEnrollment) {
          setError('Matrícula no encontrada');
          return;
        }
        
        // Obtener detalles de la materia asociada
        const subjectsResponse = await apiService.getSubjects();
        const associatedSubject = subjectsResponse.data.find((s: any) => s.id === foundEnrollment.subject_id);
        
        // Combinar datos
        setEnrollment({
          ...foundEnrollment,
          subject_name: associatedSubject?.name || 'Materia no encontrada',
          subject_code: associatedSubject?.code || 'N/A',
          subject_credits: associatedSubject?.credits || 0
        });
        
      } catch (err: any) {
        console.error('Error al cargar detalles de matrícula:', err);
        setError('No se pudieron cargar los detalles de la matrícula');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id, selectedStudent, navigate]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando detalles de la matrícula...</p>
      </div>
    );
  }

  if (error || !enrollment) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error || 'No se encontró la matrícula solicitada'}</p>
        <div className="actions">
          <Link to="/subjects" className="button secondary">
            Ver materias
          </Link>
          <Link to="/dashboard" className="button primary">
            Ir al Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="enrollment-confirmation-container">
      <div className="confirmation-header">
        <div className="confirmation-icon">✓</div>
        <h1>Matrícula Confirmada</h1>
      </div>
      
      <div className="confirmation-details">
        <h2>Detalles de la matrícula</h2>
        
        <div className="detail-row">
          <span className="detail-label">Estudiante:</span>
          <span className="detail-value">{selectedStudent?.name}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Materia:</span>
          <span className="detail-value">{enrollment.subject_name}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Código:</span>
          <span className="detail-value">{enrollment.subject_code}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Créditos:</span>
          <span className="detail-value">{enrollment.subject_credits}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Fecha de matrícula:</span>
          <span className="detail-value">{new Date(enrollment.enrollment_date).toLocaleDateString()}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">ID de matrícula:</span>
          <span className="detail-value">{enrollment.id}</span>
        </div>
      </div>
      
      <div className="confirmation-message">
        <p>Has sido matriculado correctamente en esta materia. Puedes ver toda la información sobre horarios y contenido en tu panel de estudiante.</p>
      </div>
      
      <div className="confirmation-actions">
        <Link to="/subjects" className="button secondary">
          Ver todas las materias
        </Link>
        <Link to="/dashboard" className="button primary">
          Ir al Dashboard
        </Link>
      </div>
    </div>
  );
};

export default EnrollmentConfirmation;
