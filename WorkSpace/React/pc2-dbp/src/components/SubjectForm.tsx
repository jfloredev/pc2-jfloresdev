import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiService } from '../services/apiService';
import './SubjectForm.css';

interface SubjectFormData {
  name: string;
  code: string;
  credits: number;
  teacher_id: number;
  capacity: number;
  schedule: string;
  description: string;
}

const initialFormData: SubjectFormData = {
  name: '',
  code: '',
  credits: 3,
  teacher_id: 0,
  capacity: 30,
  schedule: '',
  description: ''
};

const SubjectForm: React.FC = () => {
  const [formData, setFormData] = useState<SubjectFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Handle numeric inputs
    if (name === 'credits' || name === 'capacity') {
      setFormData(prev => ({
        ...prev,
        [name]: value === '' ? 0 : parseInt(value, 10)
      }));
    } else if (name === 'teacher_id') {
      setFormData(prev => ({
        ...prev,
        [name]: value === '' ? 0 : parseInt(value, 10)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.code) {
      setError('Por favor, completa los campos obligatorios');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await apiService.createSubject(formData);
      console.log('Materia creada:', response.data);
      setSuccess(true);
      setFormData(initialFormData); // Reset form
      
      // Redirect after a short delay
      setTimeout(() => {
        navigate('/subjects');
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Error al crear la materia');
      console.error('Error al crear materia:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="subject-form-container">
      <h1>Crear Nueva Materia</h1>
      
      {success && (
        <div className="success-message">
          ¡Materia creada exitosamente!
        </div>
      )}
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="subject-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Nombre de la Materia *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="code">Código *</label>
            <input
              type="text"
              id="code"
              name="code"
              value={formData.code}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="credits">Créditos *</label>
            <input
              type="number"
              id="credits"
              name="credits"
              min="1"
              max="10"
              value={formData.credits}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="capacity">Capacidad *</label>
            <input
              type="number"
              id="capacity"
              name="capacity"
              min="1"
              max="100"
              value={formData.capacity}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="teacher_id">ID del Profesor</label>
            <input
              type="number"
              id="teacher_id"
              name="teacher_id"
              value={formData.teacher_id || ''}
              onChange={handleChange}
              disabled={loading}
              min="1"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="schedule">Horario</label>
            <input
              type="text"
              id="schedule"
              name="schedule"
              value={formData.schedule}
              onChange={handleChange}
              disabled={loading}
              placeholder="Ej: Lunes y Miércoles 10:00-12:00"
            />
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            disabled={loading}
            rows={4}
          />
        </div>
        
        <div className="form-actions">
          <Link to="/subjects" className="back-button">
            Volver
          </Link>
          <button 
            type="submit" 
            disabled={loading} 
            className="create-button"
          >
            {loading ? 'Creando...' : 'Crear Materia'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubjectForm;
