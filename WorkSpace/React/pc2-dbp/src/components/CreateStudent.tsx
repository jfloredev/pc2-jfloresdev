import React, { useState } from 'react';
import { apiService } from '../services/apiService';
import './CreateStudent.css';

interface StudentFormData {
  first_name: string;
  last_name: string;
  email: string;
  dni: string;
  phone: string;
  birth_date: string;
  admission_date: string;
}

const initialFormData: StudentFormData = {
  first_name: '',
  last_name: '',
  email: '',
  dni: '',
  phone: '',
  birth_date: new Date().toISOString().split('T')[0], // Formato YYYY-MM-DD
  admission_date: new Date().toISOString().split('T')[0]
};

const CreateStudent: React.FC = () => {
  const [formData, setFormData] = useState<StudentFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await apiService.createStudent(formData);
      console.log('Estudiante creado:', response.data);
      setSuccess(true);
      setFormData(initialFormData); // Reset form
    } catch (err: any) {
      setError(err.message || 'Error al crear el estudiante');
      console.error('Error al crear estudiante:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-student-container">
      <h1>Crear Nuevo Estudiante</h1>
      
      {success && (
        <div className="success-message">
          ¡Estudiante creado exitosamente!
        </div>
      )}
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="create-student-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="first_name">Nombre</label>
            <input
              type="text"
              id="first_name"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="last_name">Apellido</label>
            <input
              type="text"
              id="last_name"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="dni">DNI</label>
            <input
              type="text"
              id="dni"
              name="dni"
              value={formData.dni}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">Teléfono</label>
            <input
              type="text"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="birth_date">Fecha de nacimiento</label>
            <input
              type="date"
              id="birth_date"
              name="birth_date"
              value={formData.birth_date}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="admission_date">Fecha de admisión</label>
            <input
              type="date"
              id="admission_date"
              name="admission_date"
              value={formData.admission_date}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="form-actions">
          <button 
            type="submit" 
            disabled={loading} 
            className="create-button"
          >
            {loading ? 'Creando...' : 'Crear Estudiante'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateStudent;
