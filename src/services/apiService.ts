import { Student, Subject, Attendance, Enrollment, ApiResponse } from '../types';
import { API_BASE_URL } from '../config';

class ApiService {
  private apiKey: string | null = null;

  constructor() {
    // Intentar cargar la API key del localStorage al inicializar el servicio
    const storedApiKey = localStorage.getItem('apiKey');
    if (storedApiKey) {
      this.apiKey = storedApiKey;
    }
  }

  setApiKey(apiKey: string): void {
    this.apiKey = apiKey;
    // También guardar en localStorage para persistencia
    localStorage.setItem('apiKey', apiKey);
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // API Key se envía como x-api-key según requerido por la API
    if (this.apiKey) {
      headers['x-api-key'] = this.apiKey;
    }

    return headers;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          ...this.getHeaders(),
          ...options.headers,
        },
      });

      if (!response.ok) {
        // Primero intentamos obtener el mensaje de error de la API
        let errorMessage = `Error ${response.status}: ${response.statusText}`;
        try {
          const errorData = await response.json();
          if (errorData && errorData.detail) {
            // Si es el error de límite de llamadas
            if (errorData.detail === "Limite de llamadas alcanzado") {
              throw new Error("API_LIMIT_REACHED");
            }
            errorMessage = errorData.detail;
          }
        } catch (jsonError) {
          // Si no podemos parsear la respuesta como JSON, usamos el mensaje de error genérico
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      return {
        data,
        success: true,
        message: 'Operación exitosa',
      };
    } catch (error) {
      console.error('Error en la petición:', error);
      throw error;
    }
  }

  // Métodos para estudiantes
  async getStudents(): Promise<ApiResponse<Student[]>> {
    return this.request<Student[]>('/students');
  }

  async getStudent(id: string): Promise<ApiResponse<Student>> {
    return this.request<Student>(`/students/${id}`);
  }

  // Métodos para materias
  async getSubjects(): Promise<ApiResponse<Subject[]>> {
    return this.request<Subject[]>('/subjects');
  }

  async getStudentSubjects(studentId: string): Promise<ApiResponse<Subject[]>> {
    return this.request<Subject[]>(`/students/${studentId}/subjects`);
  }

  // Métodos para asistencias
  async getAttendances(studentId: string): Promise<ApiResponse<Attendance[]>> {
    return this.request<Attendance[]>(`/students/${studentId}/attendances`);
  }

  async getAttendancesBySubject(studentId: string, subjectId: string): Promise<ApiResponse<Attendance[]>> {
    return this.request<Attendance[]>(`/students/${studentId}/subjects/${subjectId}/attendances`);
  }

  // Método para validar API key
  async validateApiKey(): Promise<ApiResponse<boolean>> {
    return this.request<boolean>('/validate');
  }

  // Métodos adicionales basados en la documentación de la API

  // Crear un estudiante
  async createStudent(studentData: {
    first_name: string;
    last_name: string;
    email: string;
    dni: string;
    phone?: string;
    birth_date: string;
    admission_date: string;
  }): Promise<ApiResponse<Student>> {
    // Convierte los datos del formulario al formato esperado por la API
    return this.request<Student>('/students', {
      method: 'POST',
      body: JSON.stringify(studentData)
    });
  }

  // Crear una materia
  async createSubject(subjectData: Partial<Subject>): Promise<ApiResponse<Subject>> {
    return this.request<Subject>('/subjects', {
      method: 'POST',
      body: JSON.stringify(subjectData)
    });
  }

  // Crear una inscripción
  async createEnrollment(enrollmentData: any): Promise<ApiResponse<any>> {
    return this.request<any>('/enrollments', {
      method: 'POST',
      body: JSON.stringify(enrollmentData)
    });
  }

  // Listar inscripciones
  async getEnrollments(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/enrollments');
  }

  // Crear una ausencia
  async createAbsence(absenceData: any): Promise<ApiResponse<any>> {
    return this.request<any>('/absences', {
      method: 'POST',
      body: JSON.stringify(absenceData)
    });
  }

  // Listar ausencias
  async getAbsences(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/absences');
  }

  // Obtener perfil de estudiante
  async getStudentProfile(studentId: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/students/${studentId}`);
  }

  // Obtener resumen de ausencias del estudiante
  async getStudentAbsenceSummary(studentId: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/students/${studentId}/absence_summary`);
  }

  // Obtener ocupación de materias
  async getSubjectsOccupancy(): Promise<ApiResponse<any>> {
    return this.request<any>('/subjects/occupancy');
  }

  // Verificar disponibilidad de inscripción
  async checkEnrollmentAvailability(params: any): Promise<ApiResponse<any>> {
    const queryString = new URLSearchParams(params).toString();
    return this.request<any>(`/enrollments/check_availability?${queryString}`);
  }

  // Listar profesores
  async getTeachers(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/teachers');
  }

  // Crear profesor
  async createTeacher(teacherData: any): Promise<ApiResponse<any>> {
    return this.request<any>('/teachers', {
      method: 'POST',
      body: JSON.stringify(teacherData)
    });
  }

  // Obtener profesor por ID
  async getTeacher(teacherId: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/teachers/${teacherId}`);
  }

  // Obtener materias de un profesor
  async getTeacherSubjects(teacherId: string): Promise<ApiResponse<any[]>> {
    return this.request<any[]>(`/teachers/${teacherId}/subjects`);
  }

  // Crear calificación
  async createGrade(gradeData: any): Promise<ApiResponse<any>> {
    return this.request<any>('/grades', {
      method: 'POST',
      body: JSON.stringify(gradeData)
    });
  }

  // Listar calificaciones
  async getGrades(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/grades');
  }

  // Obtener calificaciones de un estudiante
  async getStudentGrades(studentId: string): Promise<ApiResponse<any[]>> {
    return this.request<any[]>(`/students/${studentId}/grades`);
  }

  // Verificación de salud simple
  async checkHealth(): Promise<ApiResponse<any>> {
    return this.request<any>('/');
  }

  // Verificación de salud detallada
  async checkDetailedHealth(): Promise<ApiResponse<any>> {
    return this.request<any>('/health');
  }

  // Restablecer API key
  async resetApiKey(): Promise<ApiResponse<any>> {
    return this.request<any>('/reset_api_key', {
      method: 'POST'
    });
  }

  // Obtener materia por ID
  async getSubject(subjectId: string): Promise<ApiResponse<Subject>> {
    return this.request<Subject>(`/subjects/${subjectId}`);
  }

  // Obtener matrícula por ID
  async getEnrollment(enrollmentId: string): Promise<ApiResponse<Enrollment>> {
    return this.request<Enrollment>(`/enrollments/${enrollmentId}`);
  }
}

// Instancia singleton del servicio
export const apiService = new ApiService();
