# Configuración local de Pomelo

## Requisitos
- Node.js 24
- npm
- PostgreSQL mediante Supabase

## Instalación
- npm ci
- npm run build
- npm test

## Base de datos
Ejecutar el script SQL ubicado en supabase/migrations
desde el SQL Editor de Supabase.

Crear un archivo .env.local con las variables:
- SUPABASE_URL
- SUPABASE_PUBLISHABLE_KEY

Las credenciales se mantienen fuera del repositorio.

## Ejecución
Ejecutar npm start y acceder a http://localhost:3000

## Validación funcional
Se registró una sesión de 120 minutos en el proyecto
Diseño de interfaces, aumentando el porcentaje de
horas utilizadas del 50 % al 75 %.

La API respondió con estado HTTP 200 y se comprobó
el almacenamiento mediante una consulta SQL.

## Relación entre tablas
projects posee la clave primaria compuesta (space, id).
sessions utiliza la clave foránea (space, projectId).

La relación es uno a muchos, permitiendo que un proyecto
contenga múltiples sesiones de trabajo.
