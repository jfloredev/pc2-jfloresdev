#!/bin/bash

# Script para preparar el proyecto e instalar todas las dependencias

echo "=== Preparando el proyecto de gestión de estudiantes ==="
echo ""

# Instalación de dependencias principales
echo "Instalando React, React DOM y React Router..."
npm install react react-dom react-router-dom

# Instalación de tipos para TypeScript
echo "Instalando tipos para TypeScript..."
npm install --save-dev @types/react @types/react-dom typescript

# Instalación de herramientas de desarrollo
echo "Instalando herramientas de desarrollo..."
npm install --save-dev react-scripts @typescript-eslint/eslint-plugin @typescript-eslint/parser

# Configuración de npm scripts
echo "Configurando scripts en package.json..."
node -e "
const fs = require('fs');
const path = require('path');
const packageJsonPath = path.join(process.cwd(), 'package.json');
const packageJson = require(packageJsonPath);

packageJson.scripts = {
  ...packageJson.scripts,
  start: 'react-scripts start',
  build: 'react-scripts build',
  test: 'react-scripts test',
  eject: 'react-scripts eject'
};

fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
"

# Crear carpeta public si no existe
if [ ! -d "public" ]; then
  echo "Creando carpeta public..."
  mkdir -p public
fi

# Mensaje de finalización
echo ""
echo "=== Instalación completada ==="
echo "Ahora puedes ejecutar 'npm start' para iniciar la aplicación"
echo ""
