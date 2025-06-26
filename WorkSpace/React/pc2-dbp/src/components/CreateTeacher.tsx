import React, { useState } from 'react';
import { apiService } from '../services/apiService';
import { Link, useNavigate } from 'react-router-dom';
import './CreateTeacher.css';

interface TeacherFormData {
  first_name: string;
  last_name: string;
  email: string;
  department: string;
  phone: string;
  dni: string;
  profile_photo_key: string;
  hire_date: string;
  birth_date: string;
  address: string;
  city: string;
  postal_code: string;
  country: string;
}

const initialFormData: TeacherFormData = {
  first_name: '',
  last_name: '',
  email: '',
  department: '',
  phone: '',
  dni: '',
  profile_photo_key: '',
  hire_date: new Date().toISOString().split('T')[0], // Formato YYYY-MM-DD
  birth_date: new Date().toISOString().split('T')[0],
  address: '',
  city: '',
  postal_code: '',
  country: ''
};

const CreateTeacher: React.FC = () => {
  const [formData, setFormData] = useState<TeacherFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateEmail = (email: string): boolean => {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación básica
    if (!validateEmail(formData.email)) {
      setError('Por favor, ingresa un email válido');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await apiService.createTeacher(formData);
      console.log('Profesor creado:', response.data);
      setSuccess(true);
      setFormData(initialFormData); // Reset form
      
      // Redirect to teacher list after a short delay
      setTimeout(() => {
        navigate('/teachers');
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Error al crear el profesor');
      console.error('Error al crear profesor:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-teacher-container">
      <h1>Crear Nuevo Profesor</h1>
      
      {success && (
        <div className="success-message">
          ¡Profesor creado exitosamente!
        </div>
      )}
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="create-teacher-form">
        <h2>Información Personal</h2>
        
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
            <label htmlFor="department">Departamento</label>
            <input
              type="text"
              id="department"
              name="department"
              value={formData.department}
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
            <label htmlFor="profile_photo_key">Clave de foto de perfil</label>
            <input
              type="text"
              id="profile_photo_key"
              name="profile_photo_key"
              value={formData.profile_photo_key}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="hire_date">Fecha de contratación</label>
            <input
              type="date"
              id="hire_date"
              name="hire_date"
              value={formData.hire_date}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          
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
        </div>
        
        <h2>Dirección</h2>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="address">Dirección</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="city">Ciudad</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="postal_code">Código Postal</label>
            <input
              type="text"
              id="postal_code"
              name="postal_code"
              value={formData.postal_code}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="country">País</label>
            <input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="form-actions">
          <Link to="/teachers" className="back-button">
            Volver a la Lista
          </Link>
          <button 
            type="submit" 
            disabled={loading} 
            className="create-button"
          >
            {loading ? 'Creando...' : 'Crear Profesor'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTeacher;
