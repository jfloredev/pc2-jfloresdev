import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/apiService';
import { Subject } from '../types';
import './EnrollmentForm.css';

const EnrollmentForm: React.FC = () => {
  const { selectedStudent } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedSubjectId = searchParams.get('subject');

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>([]);
  const [error, setError] = useState('');
  const [enrollmentDate] = useState<string>(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    if (!selectedStudent) {
      navigate('/students');
      return;
    }
    
    loadSubjects();
  }, [selectedStudent, navigate]);

  useEffect(() => {
    // Si hay una materia preseleccionada desde la URL, añadirla a las seleccionadas
    if (preselectedSubjectId && subjects.length > 0) {
      const subjectId = parseInt(preselectedSubjectId, 10);
      const preselectedSubject = subjects.find(s => s.id === subjectId);
      if (preselectedSubject) {
        setSelectedSubjects(prevSelected => {
          // Solo agregar si no está ya seleccionada
          if (!prevSelected.find(s => s.id === preselectedSubject.id)) {
            return [...prevSelected, preselectedSubject];
          }
          return prevSelected;
        });
      }
    }
  }, [preselectedSubjectId, subjects]);

  const loadSubjects = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Obtener todas las materias disponibles
      const response = await apiService.getSubjects();
      
      // Obtener información de ocupación para saber cuáles están disponibles
      const occupancyResponse = await apiService.getSubjectsOccupancy();
      
      // Cruzar la información para agregar la ocupación a cada materia
      const subjectsWithOccupancy = response.data.map((subject: any) => {
        const occupancyInfo = occupancyResponse.data.find(
          (item: any) => item.subject_id === subject.id
        );
        
        return {
          ...subject,
          enrolledCount: occupancyInfo ? occupancyInfo.enrolled_count : 0,
          isFull: occupancyInfo ? occupancyInfo.enrolled_count >= subject.capacity : false
        };
      });
      
      // Filtrar solo las materias disponibles
      const availableSubjects = subjectsWithOccupancy.filter((subject: any) => !subject.isFull);
      
      setSubjects(availableSubjects);
    } catch (err: any) {
      console.error('Error al cargar materias:', err);
      setError('No se pudieron cargar las materias disponibles');
    } finally {
      setLoading(false);
    }
  };

  const handleSubjectToggle = (subject: Subject) => {
    const isSelected = selectedSubjects.some(s => s.id === subject.id);
    
    if (isSelected) {
      // Remover de la selección
      setSelectedSubjects(selectedSubjects.filter(s => s.id !== subject.id));
    } else {
      // Agregar a la selección
      setSelectedSubjects([...selectedSubjects, subject]);
    }
  };

  const calculateTotalCredits = () => {
    return selectedSubjects.reduce((total, subject) => total + subject.credits, 0);
  };

  const nextStep = () => {
    if (selectedSubjects.length === 0) {
      setError('Debes seleccionar al menos una materia para continuar');
      return;
    }
    
    setError('');
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleEnroll = async () => {
    if (!selectedStudent) {
      setError('No hay un estudiante seleccionado');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      
      // Crear matrículas para cada materia seleccionada
      const enrollmentPromises = selectedSubjects.map(subject => 
        apiService.createEnrollment({
          student_id: selectedStudent.id,
          subject_id: subject.id,
          enrollment_date: enrollmentDate
        })
      );
      
      await Promise.all(enrollmentPromises);
      
      // Avanzar al paso de confirmación
      setStep(3);
    } catch (err: any) {
      console.error('Error al matricular:', err);
      setError(err.message || 'Ocurrió un error al procesar la matrícula');
    } finally {
      setLoading(false);
    }
  };

  const renderStepOne = () => {
    if (loading) {
      return (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Cargando materias disponibles...</p>
        </div>
      );
    }
    
    if (error) {
      return (
        <div className="error-message">
          {error}
        </div>
      );
    }
    
    if (subjects.length === 0) {
      return (
        <div className="no-subjects-message">
          <p>No hay materias disponibles para matricularte.</p>
          <button 
            onClick={() => navigate('/subjects')}
            className="button secondary"
          >
            Ver todas las materias
          </button>
        </div>
      );
    }
    
    return (
      <div className="step-content">
        <h2>Selecciona las materias para matricularte</h2>
        
        <div className="subjects-grid">
          {subjects.map(subject => (
            <div 
              key={subject.id} 
              className={`subject-card ${selectedSubjects.some(s => s.id === subject.id) ? 'selected' : ''}`}
              onClick={() => handleSubjectToggle(subject)}
            >
              <div className="subject-header">
                <h3>{subject.name}</h3>
                <div className="subject-code">{subject.code}</div>
              </div>
              
              <div className="subject-info">
                <p><strong>Créditos:</strong> {subject.credits}</p>
                <p><strong>Capacidad:</strong> {(subject as any).capacity || 'N/A'}</p>
                <p><strong>Matriculados:</strong> {(subject as any).enrolledCount || 0}</p>
              </div>
              
              <div className="subject-footer">
                <div className={`checkbox ${selectedSubjects.some(s => s.id === subject.id) ? 'checked' : ''}`}>
                  {selectedSubjects.some(s => s.id === subject.id) && <span>✓</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="enrollment-summary">
          <p><strong>Materias seleccionadas:</strong> {selectedSubjects.length}</p>
          <p><strong>Total de créditos:</strong> {calculateTotalCredits()}</p>
        </div>
        
        <div className="form-actions">
          <button 
            className="button secondary"
            onClick={() => navigate('/subjects')}
          >
            Cancelar
          </button>
          <button 
            className="button primary"
            onClick={nextStep}
            disabled={selectedSubjects.length === 0}
          >
            Continuar
          </button>
        </div>
      </div>
    );
  };

  const renderStepTwo = () => {
    return (
      <div className="step-content">
        <h2>Confirma tu selección de materias</h2>
        
        <div className="enrollment-review">
          <h3>Materias seleccionadas</h3>
          <table className="review-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Créditos</th>
              </tr>
            </thead>
            <tbody>
              {selectedSubjects.map(subject => (
                <tr key={subject.id}>
                  <td>{subject.code}</td>
                  <td>{subject.name}</td>
                  <td>{subject.credits}</td>
                </tr>
              ))}
              <tr className="total-row">
                <td colSpan={2}>Total de créditos</td>
                <td>{calculateTotalCredits()}</td>
              </tr>
            </tbody>
          </table>
          
          <div className="enrollment-details">
            <p><strong>Estudiante:</strong> {selectedStudent?.name}</p>
            <p><strong>Fecha de matrícula:</strong> {enrollmentDate}</p>
          </div>
          
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
        </div>
        
        <div className="form-actions">
          <button 
            className="button secondary"
            onClick={prevStep}
            disabled={loading}
          >
            Atrás
          </button>
          <button 
            className="button primary"
            onClick={handleEnroll}
            disabled={loading}
          >
            {loading ? 'Procesando...' : 'Confirmar matrícula'}
          </button>
        </div>
      </div>
    );
  };

  const renderStepThree = () => {
    return (
      <div className="step-content">
        <div className="enrollment-success">
          <div className="success-icon">✓</div>
          <h2>¡Matrícula completada con éxito!</h2>
          <p>Te has matriculado correctamente en {selectedSubjects.length} {selectedSubjects.length === 1 ? 'materia' : 'materias'}.</p>
          
          <div className="enrollment-summary">
            <p><strong>Total de créditos:</strong> {calculateTotalCredits()}</p>
          </div>
          
          <div className="form-actions centered">
            <button 
              className="button secondary"
              onClick={() => navigate('/subjects')}
            >
              Ver materias
            </button>
            <button 
              className="button primary"
              onClick={() => navigate('/dashboard')}
            >
              Ir al Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderStepIndicator = () => {
    return (
      <div className="step-indicator">
        <div className={`step ${step >= 1 ? 'active' : ''}`}>
          <div className="step-number">1</div>
          <div className="step-title">Selección</div>
        </div>
        <div className="step-line"></div>
        <div className={`step ${step >= 2 ? 'active' : ''}`}>
          <div className="step-number">2</div>
          <div className="step-title">Revisión</div>
        </div>
        <div className="step-line"></div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>
          <div className="step-number">3</div>
          <div className="step-title">Confirmación</div>
        </div>
      </div>
    );
  };

  return (
    <div className="enrollment-form-container">
      <h1>Proceso de Matrícula</h1>
      
      {renderStepIndicator()}
      
      <div className="enrollment-form-content">
        {step === 1 && renderStepOne()}
        {step === 2 && renderStepTwo()}
        {step === 3 && renderStepThree()}
      </div>
    </div>
  );
};

export default EnrollmentForm;
