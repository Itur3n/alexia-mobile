# Alexia Mobile

Interfaz web adaptable para facilitar el uso de la plataforma educativa Alexia en móviles, tablets y ordenadores.

> **Estado:** primera versión de interfaz. Todavía no está conectada a Alexia ni consulta datos reales.

## Objetivos

- Reorganizar la navegación de Alexia para pantallas pequeñas.
- Mantener las secciones identificadas en la plataforma original: visión general, áreas, seguimiento diario, boletines, galerías, enlaces, calificaciones, agenda, evaluación, comunicación y tareas.
- No inventar ni modificar calificaciones.
- Integrar únicamente mecanismos oficiales y autorizados de Alexia cuando se confirme su disponibilidad.

## Desarrollo

Requisitos: Node.js 20.9 o posterior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Estado de integración

La interfaz actual utiliza contenido demostrativo y estados vacíos. Para conectar datos reales será necesario obtener documentación y credenciales de integración autorizadas de Alexia/Educaria. No introduzcas contraseñas, cookies ni tokens de Alexia en el frontend ni en el repositorio.

## Tecnología

- Next.js
- React
- TypeScript
- CSS responsive
- Lucide React
