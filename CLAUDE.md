# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

System ASN es una aplicación web completa construida con Next.js 15, que incluye autenticación, dashboard administrativo y páginas públicas. El proyecto utiliza TypeScript, Tailwind CSS, shadcn/ui para componentes, Prisma como ORM para MySQL, y NextAuth.js para la autenticación.

## Development Commands

### Instalación
```bash
npm install
```

### Servidor de desarrollo
```bash
npm run dev
# El servidor estará disponible en http://localhost:3000
```

### Build y producción
```bash
npm run build
npm start
```

### Base de datos
```bash
# Sincronizar el schema con la base de datos
npm run db:push

# Abrir Prisma Studio para gestionar la base de datos
npm run db:studio

# Generar el cliente de Prisma después de cambios en el schema
npm run db:generate
```

### Linting
```bash
npm run lint
```

## Environment Setup

Antes de ejecutar el proyecto, copia `.env.example` a `.env` y configura las variables:

```env
DATABASE_URL="mysql://usuario:password@localhost:3306/systemasn"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="genera-un-secret-con-openssl-rand-base64-32"
```

## Architecture

### Tech Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Database**: MySQL with Prisma ORM
- **Authentication**: NextAuth.js v4 with JWT strategy
- **Icons**: Lucide React

### Directory Structure

```
/app
  /(public)         # Rutas públicas con layout compartido
    /page.tsx       # Página de inicio
    /conocenos      # Página "Conócenos"
    /asociate       # Página de asociación
    /beneficios     # Página de beneficios
    /noticias       # Página de noticias
    /contacto       # Página de contacto
  /(auth)           # Rutas de autenticación sin layout
    /login          # Página de login
  /dashboard        # Rutas protegidas del dashboard
    /layout.tsx     # Layout con sidebar y header
    /page.tsx       # Dashboard principal
  /api/auth         # API routes de NextAuth.js
/components
  /ui               # Componentes de shadcn/ui
  /layout           # Componentes de layout (navbar, footer, sidebar, etc)
  /providers        # Providers de contexto (auth-provider)
/lib
  /auth.ts          # Configuración de NextAuth
  /prisma.ts        # Cliente de Prisma
  /utils.ts         # Utilidades (cn para clsx/tailwind-merge)
/prisma
  /schema.prisma    # Schema de la base de datos
/types
  /next-auth.d.ts   # Tipos extendidos de NextAuth
```

### Key Design Decisions

1. **Grupos de Rutas**: Se utilizan grupos de rutas `(public)` y `(auth)` para organizar páginas con diferentes layouts sin afectar las URLs.

2. **Protección de Rutas**: El middleware de Next.js protege todas las rutas bajo `/dashboard/*` usando NextAuth.js.

3. **Autenticación**:
   - Estrategia de JWT en lugar de sesiones de base de datos
   - Credentials provider para login con email/password
   - Las contraseñas se hashean con bcrypt
   - El rol del usuario se almacena en el token JWT

4. **Base de Datos**:
   - Schema de Prisma incluye modelos para User, Account, Session y VerificationToken
   - Compatible con NextAuth.js usando PrismaAdapter

5. **UI Components**:
   - shadcn/ui proporciona componentes reutilizables y personalizables
   - Usa Radix UI primitives para accesibilidad
   - Tailwind CSS para estilos con tema personalizable (light/dark)

## Database Schema

El schema principal incluye:
- **User**: id, name, email, password (hashed), role, timestamps
- **Account**: Para OAuth providers (preparado para futura expansión)
- **Session**: Para gestión de sesiones
- **VerificationToken**: Para verificación de email

## Authentication Flow

1. Usuario ingresa credenciales en `/login`
2. NextAuth valida contra la base de datos usando Prisma
3. Si es válido, crea un JWT con información del usuario (incluyendo role)
4. El middleware protege rutas `/dashboard/*` verificando el JWT
5. El usuario puede acceder al dashboard y cerrar sesión

## Public Pages

Las páginas públicas incluyen:
- **/** - Landing page con hero section y features
- **/conocenos** - Información sobre la organización
- **/asociate** - Formulario de registro
- **/beneficios** - Lista de beneficios para miembros
- **/noticias** - Feed de noticias
- **/contacto** - Formulario de contacto

## Dashboard

El dashboard protegido incluye:
- Vista principal con estadísticas y métricas
- Sidebar de navegación con enlaces a diferentes secciones
- Header con perfil de usuario y opción de logout
- Preparado para expandir con módulos de usuarios, reportes, estadísticas, configuración
