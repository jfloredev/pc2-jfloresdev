// Tipos para el sistema de gestión de estudiantes

export interface Student {
  id: number;
  name: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  dni: string;
  admission_date: string;
  birth_date: string;
  status?: 'active' | 'inactive';
}

export interface Subject {
  id: number;
  name: string;
  code: string;
  credits: number;
  teacher_id?: number;
  teacher_name?: string;
  capacity: number;
  schedule?: string;
  description?: string;
  enrolledCount?: number;
  isFull?: boolean;
}

export interface Attendance {
  id: string;
  student_id: string;
  subject_id: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  notes?: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone?: string;
  specialization: string;
  status: 'active' | 'inactive';
}

export interface Grade {
  id: string;
  student_id: string;
  subject_id: string;
  value: number;
  date: string;
  description?: string;
}

export interface Enrollment {
  id: number;
  student_id: number;
  subject_id: number;
  enrollment_date: string;
  status?: 'active' | 'withdrawn' | 'completed';
}

export interface AuthContextType {
  apiKey: string | null;
  isAuthenticated: boolean;
  selectedStudent: Student | null;
  login: (apiKey: string) => Promise<void>;
  logout: () => void;
  selectStudent: (student: Student) => void;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}
