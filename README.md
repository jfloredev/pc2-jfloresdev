# Proyecto de Gestión de Estudiantes

Este proyecto implementa una aplicación de gestión de estudiantes, en la cual el usuario puede autenticarte, navegar entre diferentes vistas de estudiantes, materias y asistencias. La aplicación también maneja el cierre de sesión y la eliminación de la API key.

## Funcionalidades

1. **Autenticación**: 
   - El usuario se autentica con su API key.
   - Al autenticarse correctamente, se muestra una lista de estudiantes.
   
2. **Selección de Estudiante**: 
   - El usuario selecciona un estudiante para ver su información detallada.
   
3. **Dashboard**: 
   - Después de seleccionar un estudiante, el usuario es redirigido al dashboard, donde se muestra un resumen de la información del estudiante.
   
4. **Navegación entre vistas**: 
   - El usuario puede navegar libremente entre las vistas de materias y asistencias.
   
5. **Cierre de sesión**:
   - Al cerrar sesión, se elimina la API key y se redirige al login.

## Ejemplo Visual

En la carpeta `media/ejemplo1.gif` encontrará un ejemplo conceptual de cómo podría verse la aplicación. Este ejemplo es solo una guía, no es necesario replicarlo exactamente. Lo importante es implementar las funcionalidades y componentes requeridos.

## Consideraciones Adicionales

- Se proporcionan 150 llamadas a la API para completar la prueba. Si se agotan, se descontarán 5 puntos por reiniciar el contador.
- Puede utilizar el endpoint `/docs` para explorar la API completa.
- Enfóquese en la funcionalidad y en la estructura de componentes más que en el diseño elaborado.
- Asegúrese de manejar correctamente las llamadas asíncronas y mostrar estados de carga.
- Implemente alertas o notificaciones para errores y operaciones exitosas.

## API KEY

Revisa tu correo para encontrar tu respectiva API key.

## Link para Backend

El link para consumir el backend es:

[http://pc2-matricula-alb-2123051620.us-east-1.elb.amazonaws.com/](http://pc2-matricula-alb-2123051620.us-east-1.elb.amazonaws.com/)

Puedes revisar la documentación de la API en Swagger en: `/docs`

## Asignación de GitHub Classroom

Puedes acceder a la asignación de GitHub Classroom en el siguiente enlace.

## ¡Buena suerte!
