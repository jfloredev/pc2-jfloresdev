#!/bin/bash

# Script para instalar y ejecutar la aplicación de gestión de estudiantes

echo "=== Iniciando instalación de la aplicación de Gestión de Estudiantes ==="
echo ""

# Instalar dependencias
echo "Instalando dependencias del proyecto..."
npm install

# Iniciar la aplicación
echo ""
echo "=== Iniciando la aplicación ==="
echo "La aplicación se abrirá en tu navegador predeterminado."
echo "Recuerda que para usar la aplicación necesitas tu API key personal."
echo ""
echo "Presiona Ctrl+C en la terminal para detener la aplicación."
echo ""

npm start
