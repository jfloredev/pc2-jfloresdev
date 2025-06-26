import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthContextType, Student } from '../types';
import { apiService } from '../services/apiService';

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Cargar API key del localStorage al inicializar
  useEffect(() => {
    const storedApiKey = localStorage.getItem('apiKey');
    const storedStudent = localStorage.getItem('selectedStudent');
    
    if (storedApiKey) {
      setApiKey(storedApiKey);
      // Asegurarse de que el servicio API tenga la API key configurada
      apiService.setApiKey(storedApiKey);
    }
    
    if (storedStudent) {
      setSelectedStudent(JSON.parse(storedStudent));
    }
  }, []);

  const login = async (newApiKey: string): Promise<void> => {
    try {
      // Configurar la API key primero para poder usarla en las llamadas
      apiService.setApiKey(newApiKey);
      
      // Validar la API key haciendo una petición real
      // Intentamos obtener la lista de estudiantes para probar la API key
      await apiService.getStudents();
      
      // Si la petición fue exitosa (no hubo excepción), guardamos la API key
      setApiKey(newApiKey);
      localStorage.setItem('apiKey', newApiKey);
    } catch (error: any) {
      console.error("Error al validar API key:", error);
      // Propagamos el error específico de API_LIMIT_REACHED
      if (error.message === "API_LIMIT_REACHED") {
        throw error;
      }
      throw new Error('API Key inválida');
    }
  };

  const logout = (): void => {
    setApiKey(null);
    setSelectedStudent(null);
    localStorage.removeItem('apiKey');
    localStorage.removeItem('selectedStudent');
  };

  const selectStudent = (student: Student): void => {
    setSelectedStudent(student);
    localStorage.setItem('selectedStudent', JSON.stringify(student));
  };

  const value: AuthContextType = {
    apiKey,
    isAuthenticated: !!apiKey,
    selectedStudent,
    login,
    logout,
    selectStudent,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};
