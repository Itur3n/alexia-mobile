# Alexia Mobile

Interfaz web adaptable para consultar Alexia desde móvil, tablet y ordenador.

## Estado actual

- Interfaz responsive basada en las secciones identificadas en Alexia.
- Protección de acceso mediante autenticación HTTP Basic en el servidor.
- Enlace a la página oficial de inicio de sesión de Alexia.
- **Todavía no importa calificaciones, tareas ni otros datos reales.** No se presentan datos de demostración como si fueran datos de tu cuenta.

## Despliegue en Vercel

En **Project Settings → Environment Variables**, configura estas dos variables para Production (y Preview si quieres proteger también las previews):

- `ALEXIA_MOBILE_USER`: nombre de usuario para entrar en tu web privada.
- `ALEXIA_MOBILE_PASSWORD`: contraseña larga y única para proteger tu web.

Después, vuelve a desplegar el proyecto. Si falta alguna variable, la aplicación devuelve un error de configuración en lugar de quedar abierta accidentalmente.

No reutilices tu contraseña de Alexia como contraseña de Alexia Mobile. No guardes credenciales, cookies ni tokens de Alexia en GitHub, variables públicas `NEXT_PUBLIC_*) ni en el navegador.

## Desarrollo local

Requisitos: Node.js 20.9 o posterior.

Copia `.env.example` a `.env.local` y configura ambas variables:

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Integración con Alexia

El inicio de sesión de Alexia se abre en el dominio oficial. La autenticación de la web privada **no inicia sesión en Alexia**.

La API REST de Alexia no tiene documentación pública completa para esta instalación. Tampoco se ha confirmado un flujo de sesión web que permita a un servidor de Vercel consultar los datos de una cuenta de alumno. Por eso esta versión no intenta copiar cookies, extraer contraseñas ni saltarse controles de acceso.

El siguiente trabajo técnico es identificar, mediante una sesión iniciada por el propio usuario y respetando los permisos y condiciones de Alexia, si existe un método de consulta compatible. No se debe automatizar la extracción de datos hasta verificarlo.

## Tecnología

- Next.js 15
- React 19
- TypeScript
- Vercel Functions
- Lucide React
