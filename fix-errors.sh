#!/bin/bash

# Script para corregir errores comunes en la aplicación

echo "=== Corrigiendo errores comunes ==="
echo ""

# Crear carpeta public si no existe
if [ ! -d "public" ]; then
  echo "Creando carpeta public..."
  mkdir -p public
fi

# Crear index.html si no existe
if [ ! -f "public/index.html" ]; then
  echo "Creando archivo index.html..."
  cat > public/index.html << 'EOF'
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <meta
      name="description"
      content="Sistema de Gestión de Estudiantes"
    />
    <title>Gestión de Estudiantes</title>
  </head>
  <body>
    <noscript>Necesitas habilitar JavaScript para ejecutar esta aplicación.</noscript>
    <div id="root"></div>
  </body>
</html>
EOF
fi

# Crear archivo de React App declarations
echo "Creando declaraciones de tipos para React..."
mkdir -p src/react-app-env.d.ts

cat > src/react-app-env.d.ts << 'EOF'
/// <reference types="react-scripts" />
EOF

# Corregir posibles problemas de react-router-dom
echo "Actualizando dependencia de react-router-dom..."
npm install react-router-dom@6.9.0 --save

echo ""
echo "=== Correcciones completadas ==="
echo "Ahora ejecuta 'npm start' para iniciar la aplicación"
echo ""
