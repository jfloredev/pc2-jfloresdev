# Sistema de Gestión Estudiantil - React + TypeScript

Este proyecto implementa una aplicación completa de gestión estudiantil desarrollada en React con TypeScript que consume una API REST. La aplicación incluye autenticación por API key, vistas protegidas, manejo de estudiantes, materias, asistencias, profesores, calificaciones y un sistema de matrícula multi-paso.

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Pasos para ejecutar el proyecto

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/CS2031-DBP/pc2-frontend-jfloredev.git
   cd pc2-frontend-jfloredev
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar la aplicación:**
   ```bash
   npm start
   ```

4. **Abrir en el navegador:**
   - La aplicación se abrirá automáticamente en `http://localhost:3000`
   - Si no se abre automáticamente, navega a esa URL

### Acceso al sistema

1. **Ingreso con API Key:**
   - Al abrir la aplicación, se mostrará la pantalla de login
   - Ingresa tu API key (revisa tu correo para obtenerla)
   - Haz clic en "Iniciar Sesión"

2. **Dashboard Principal:**
   - Una vez autenticado, accederás al dashboard general
   - Puedes navegar a diferentes secciones usando el menú

3. **Funcionalidades disponibles:**
   - **Estudiantes**: Ver, crear y gestionar estudiantes
   - **Profesores**: Administrar profesores del sistema
   - **Materias**: Crear y ver materias disponibles
   - **Matrícula**: Proceso multi-paso para inscribir estudiantes
   - **Asistencias**: Control de asistencia por estudiante
   - **Dashboard específico**: Selecciona un estudiante para ver su información detallada

## ✨ Funcionalidades Principales

### Autenticación y Seguridad
- **Login con API Key**: Autenticación segura mediante API key personal
- **Vistas Protegidas**: Acceso controlado a las diferentes secciones
- **Manejo de Sesión**: Persistencia de la sesión y cierre seguro

### Gestión de Estudiantes
- **Lista de Estudiantes**: Visualización completa de todos los estudiantes
- **Crear Estudiante**: Formulario para agregar nuevos estudiantes
- **Dashboard Individual**: Información detallada por estudiante seleccionado

### Gestión Académica
- **Materias**: Crear, visualizar y gestionar materias del sistema
- **Profesores**: Administración completa de profesores
- **Matrícula Multi-paso**: Proceso guiado para inscribir estudiantes en materias
- **Asistencias**: Control y seguimiento de asistencia por estudiante
- **Calificaciones**: Gestión de notas y evaluaciones

### Navegación y UX
- **Dashboard Adaptativo**: Interfaz que cambia según el contexto (con/sin estudiante)
- **Navegación Intuitiva**: Menú claro y acceso rápido a todas las funciones
- **Estados de Carga**: Indicadores visuales durante las operaciones
- **Manejo de Errores**: Alertas y mensajes informativos para el usuario

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework principal
- **TypeScript** - Tipado estático
- **React Router DOM** - Navegación y rutas
- **CSS3** - Estilos y diseño responsivo
- **Context API** - Manejo de estado global

## 📋 Scripts Disponibles

En el directorio del proyecto, puedes ejecutar:

### `npm start`
Ejecuta la aplicación en modo desarrollo.
Abre [http://localhost:3000](http://localhost:3000) para verla en el navegador.

### `npm run build`
Construye la aplicación para producción en la carpeta `build`.

### `npm test`
Ejecuta las pruebas en modo interactivo.

### Scripts adicionales incluidos:
- `./setup.sh` - Instalación automática de dependencias
- `./run.sh` - Ejecución rápida del proyecto
- `./fix-errors.sh` - Corrección automática de errores comunes

## 🔧 Configuración de API

### API Key
- Revisa tu correo para encontrar tu API key personal
- La API key se ingresa en la pantalla de login
- Se almacena de forma segura en el navegador

### Backend URL
El sistema consume la API REST ubicada en:
```
http://pc2-matricula-alb-2123051620.us-east-1.elb.amazonaws.com/
```

### Documentación de la API
Puedes revisar la documentación completa en Swagger:
```
http://pc2-matricula-alb-2123051620.us-east-1.elb.amazonaws.com/docs
```

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── Dashboard.tsx    # Dashboard principal y por estudiante
│   ├── Login.tsx        # Autenticación con API key
│   ├── StudentList.tsx  # Lista y gestión de estudiantes
│   ├── Subjects.tsx     # Gestión de materias
│   ├── Attendances.tsx  # Control de asistencias
│   ├── TeacherList.tsx  # Gestión de profesores
│   ├── EnrollmentForm.tsx # Proceso de matrícula
│   └── ...              # Otros componentes
├── context/             # Context API para estado global
├── services/            # Servicios para API calls
├── types/               # Definiciones de TypeScript
└── App.tsx             # Componente principal y rutas
```

## ⚠️ Consideraciones Importantes

### Límites de API
- Se proporcionan **150 llamadas** a la API para completar la prueba
- Si se agotan las llamadas, se descontarán 5 puntos por reiniciar el contador
- La aplicación maneja automáticamente los errores de límite de API

### Desarrollo y Testing
- Utiliza el endpoint `/docs` para explorar la API completa
- Enfócate en la funcionalidad y estructura de componentes
- La aplicación maneja correctamente las llamadas asíncronas
- Incluye estados de carga y manejo de errores
- Implementa alertas para operaciones exitosas y errores

### Uso Recomendado
1. **Primero**: Prueba el login con tu API key
2. **Explora**: Navega por el dashboard general
3. **Crea datos**: Agrega estudiantes y profesores si es necesario
4. **Selecciona estudiante**: Para acceder a funcionalidades específicas
5. **Prueba flujos**: Matrícula, asistencias, gestión de materias

## 🆘 Solución de Problemas

### Error de instalación
```bash
# Limpiar caché de npm
npm cache clean --force
npm install
```

### Error de ejecución
```bash
# Verificar versión de Node.js
node --version
# Debe ser 14 o superior
```

### Problemas de API
- Verifica que tengas una API key válida
- Comprueba la conexión a internet
- Revisa la consola del navegador para errores específicos

## 📝 API Key y Backend

### API KEY
Revisa tu correo para encontrar tu respectiva API key.

### Link para Backend
El link para consumir el backend es:
[http://pc2-matricula-alb-2123051620.us-east-1.elb.amazonaws.com/](http://pc2-matricula-alb-2123051620.us-east-1.elb.amazonaws.com/)

Documentación Swagger: [/docs](http://pc2-matricula-alb-2123051620.us-east-1.elb.amazonaws.com/docs)

---
**Desarrollado por**: Juan Renato Flores  
**Tecnologías**: React + TypeScript + CSS3  
**Fecha**: Diciembre 2024

## ¡Buena suerte!
