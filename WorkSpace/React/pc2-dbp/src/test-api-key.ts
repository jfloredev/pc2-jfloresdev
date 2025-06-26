/**
 * Este script permite probar una API key contra varios endpoints de la API
 * Útil para verificar que la API key sea válida y qué endpoints están disponibles
 */

import { apiService } from './services/apiService';

/**
 * Función para probar una API key con varios endpoints
 * @param apiKey La API key a probar
 */
export async function testApiKey(apiKey: string): Promise<void> {
  console.log(`Probando API key: ${apiKey}`);
  
  // Configurar la API key en el servicio
  apiService.setApiKey(apiKey);
  
  try {
    // Comprobar salud general de la API
    console.log("\n--- Comprobación de Salud ---");
    const healthCheck = await apiService.checkHealth();
    console.log("Estado de salud de la API:", healthCheck.success ? "OK" : "Error");
    
    // Probar obtener estudiantes
    console.log("\n--- Listado de Estudiantes ---");
    const students = await apiService.getStudents();
    console.log(`Estudiantes encontrados: ${students.data.length}`);
    if (students.data.length > 0) {
      console.log("Primer estudiante:", students.data[0]);
    }
    
    // Probar obtener materias
    console.log("\n--- Listado de Materias ---");
    const subjects = await apiService.getSubjects();
    console.log(`Materias encontradas: ${subjects.data.length}`);
    if (subjects.data.length > 0) {
      console.log("Primera materia:", subjects.data[0]);
    }
    
    // Probar obtener profesores
    console.log("\n--- Listado de Profesores ---");
    const teachers = await apiService.getTeachers();
    console.log(`Profesores encontrados: ${teachers.data.length}`);
    if (teachers.data.length > 0) {
      console.log("Primer profesor:", teachers.data[0]);
    }
    
    // Probar obtener grados/calificaciones
    console.log("\n--- Listado de Calificaciones ---");
    const grades = await apiService.getGrades();
    console.log(`Calificaciones encontradas: ${grades.data.length}`);
    if (grades.data.length > 0) {
      console.log("Primera calificación:", grades.data[0]);
    }
    
    console.log("\n=== Prueba completada con éxito! ===");
    console.log("La API key es válida y puede acceder a los endpoints principales.");
    
  } catch (error) {
    console.error("\n❌ Error durante la prueba:");
    console.error(error);
    console.error("\nLa API key podría no ser válida o el límite de llamadas podría estar alcanzado.");
  }
}

// Para usar esta función desde otro archivo:
// import { testApiKey } from './test-api-key';
// testApiKey('tu-api-key-aquí');

// Si quieres ejecutar este archivo directamente, 
// descomenta la siguiente línea y usa un API key válida:
// testApiKey('4572e53c786a3178bc7b89784aedc73a');
