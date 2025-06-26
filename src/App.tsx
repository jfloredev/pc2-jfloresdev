import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import StudentList from './components/StudentList';
import CreateStudent from './components/CreateStudent';
import Dashboard from './components/Dashboard';
import Subjects from './components/Subjects';
import SubjectForm from './components/SubjectForm';
import SubjectDetails from './components/SubjectDetails';
import EnrollmentForm from './components/EnrollmentForm';
import EnrollmentConfirmation from './components/EnrollmentConfirmation';
import Attendances from './components/Attendances';
import TeacherList from './components/TeacherList';
import CreateTeacher from './components/CreateTeacher';
import Navbar from './components/Navbar';
import './App.css';

// Componente para rutas protegidas
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
};

// Componente para rutas que requieren estudiante seleccionado
const StudentRequiredRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, selectedStudent } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  if (!selectedStudent) {
    return <Navigate to="/students" replace />;
  }
  
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="app">
      <Navbar />
      <main className="app-content">
      <Routes>
        {/* Ruta de login */}
        <Route 
          path="/" 
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
          } 
        />
        
        {/* Ruta de lista de estudiantes */}
        <Route 
          path="/students" 
          element={
            <ProtectedRoute>
              <StudentList />
            </ProtectedRoute>
          } 
        />
        
        {/* Ruta para crear estudiantes */}
        <Route 
          path="/students/create" 
          element={
            <ProtectedRoute>
              <CreateStudent />
            </ProtectedRoute>
          } 
        />
        
        {/* Ruta del dashboard */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Ruta de materias */}
        <Route 
          path="/subjects" 
          element={
            <ProtectedRoute>
              <Subjects />
            </ProtectedRoute>
          } 
        />
        
        {/* Ruta para crear materias */}
        <Route 
          path="/subjects/create" 
          element={
            <ProtectedRoute>
              <SubjectForm />
            </ProtectedRoute>
          } 
        />
        
        {/* Ruta para ver detalles de una materia */}
        <Route 
          path="/subjects/:id" 
          element={
            <StudentRequiredRoute>
              <SubjectDetails />
            </StudentRequiredRoute>
          } 
        />
        
        {/* Ruta para el proceso de matrícula */}
        <Route 
          path="/enrollments/create" 
          element={
            <StudentRequiredRoute>
              <EnrollmentForm />
            </StudentRequiredRoute>
          } 
        />
        
        {/* Ruta para confirmación de matrícula */}
        <Route 
          path="/enrollments/:id/confirmation" 
          element={
            <StudentRequiredRoute>
              <EnrollmentConfirmation />
            </StudentRequiredRoute>
          } 
        />
        
        {/* Ruta de asistencias */}
        <Route 
          path="/attendances" 
          element={
            <StudentRequiredRoute>
              <Attendances />
            </StudentRequiredRoute>
          } 
        />

        {/* Ruta de profesores */}
        <Route 
          path="/teachers" 
          element={
            <ProtectedRoute>
              <TeacherList />
            </ProtectedRoute>
          } 
        />
        
        {/* Ruta para crear profesores */}
        <Route 
          path="/teachers/create" 
          element={
            <ProtectedRoute>
              <CreateTeacher />
            </ProtectedRoute>
          } 
        />
        
        {/* Ruta catch-all para URLs no encontradas */}
        <Route 
          path="*" 
          element={<Navigate to={isAuthenticated ? "/students" : "/"} replace />} 
        />
      </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
};

export default App;
