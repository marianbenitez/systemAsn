# System ASN

Sistema de gestión completo con autenticación, dashboard administrativo y páginas públicas construido con Next.js 15, TypeScript, Tailwind CSS y MySQL.

## Características

- 🔐 **Autenticación completa** con NextAuth.js
- 📊 **Dashboard administrativo** con protección de rutas
- 🎨 **UI moderna** con shadcn/ui y Tailwind CSS
- 🗄️ **Base de datos MySQL** con Prisma ORM
- 📱 **Diseño responsive** para todos los dispositivos
- 🚀 **Next.js 15** con App Router
- 📝 **TypeScript** para type safety

## Páginas Públicas

- **Inicio** - Landing page con hero section y características
- **Conócenos** - Información sobre la organización
- **Asóciate** - Formulario de registro
- **Beneficios** - Lista de ventajas para miembros
- **Noticias** - Feed de noticias y actualizaciones
- **Contacto** - Formulario de contacto

## Dashboard

Panel administrativo protegido con:
- Vista general con métricas y estadísticas
- Gestión de usuarios (preparado para expandir)
- Reportes y análisis (preparado para expandir)
- Configuración del sistema (preparado para expandir)

## Requisitos Previos

- Node.js 18.0 o superior
- MySQL 8.0 o superior
- npm o yarn

## Inicio Rápido

> 📖 **Para una guía detallada de configuración paso a paso, consulta [SETUP.md](./SETUP.md)**

### Configuración Rápida

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd systemAsn
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar MySQL y crear la base de datos**
   ```sql
   CREATE DATABASE systemasn;
   ```

4. **Configurar .env**

   Edita el archivo `.env` y actualiza la línea DATABASE_URL con tus credenciales:
   ```env
   DATABASE_URL="mysql://root:tu_password@localhost:3307/systemasn"
   ```

5. **Sincronizar la base de datos**
   ```bash
   npm run db:push
   ```

6. **Crear usuarios de prueba**
   ```bash
   npm run db:seed
   ```

7. **Iniciar el servidor**
   ```bash
   npm run dev
   ```

Visita http://localhost:3000 y usa las credenciales de prueba para iniciar sesión.

## Usuarios de Prueba

El sistema incluye 3 usuarios predefinidos con diferentes niveles de acceso:

| Rol | Email | Password | Permisos |
|-----|-------|----------|----------|
| 🔴 **SuperAdmin** | superadmin@system.com | SuperAdmin123 | Acceso completo al sistema |
| 🟡 **Admin** | admin@system.com | Admin123 | Gestión administrativa |
| 🟢 **User** | user@system.com | User123 | Acceso básico |

Para crear estos usuarios, ejecuta:
```bash
npm run db:seed
```

## Gestión de la Base de Datos

### Prisma Studio (GUI Visual)

Para ver y editar datos de forma visual:

```bash
npm run db:studio
```

Esto abrirá una interfaz web en http://localhost:5555 donde puedes:
- Ver todos los usuarios y datos
- Editar registros existentes
- Crear nuevos registros
- Eliminar datos

## Uso

### Modo Desarrollo

```bash
npm run dev
```

El sitio estará disponible en [http://localhost:3000](http://localhost:3000)

### Build para Producción

```bash
npm run build
npm start
```

### Comandos Disponibles

```bash
# Desarrollo
npm run dev              # Iniciar servidor de desarrollo
npm run build            # Compilar para producción
npm start                # Iniciar servidor de producción

# Base de Datos
npm run db:push          # Sincronizar schema con BD
npm run db:studio        # Abrir Prisma Studio (GUI)
npm run db:generate      # Generar cliente de Prisma
npm run db:seed          # Crear usuarios de prueba

# Linting
npm run lint             # Ejecutar ESLint
```

## Estructura del Proyecto

```
systemAsn/
├── app/
│   ├── (public)/          # Páginas públicas
│   │   ├── page.tsx       # Inicio
│   │   ├── conocenos/
│   │   ├── asociate/
│   │   ├── beneficios/
│   │   ├── noticias/
│   │   └── contacto/
│   ├── (auth)/            # Autenticación
│   │   └── login/
│   ├── dashboard/         # Dashboard protegido
│   └── api/auth/          # API de NextAuth
├── components/
│   ├── ui/                # Componentes shadcn/ui
│   ├── layout/            # Layouts y navegación
│   └── providers/         # Context providers
├── lib/
│   ├── auth.ts            # Configuración NextAuth
│   ├── prisma.ts          # Cliente Prisma
│   └── utils.ts           # Utilidades
├── prisma/
│   └── schema.prisma      # Schema de la BD
└── types/
    └── next-auth.d.ts     # Tipos TypeScript
```

## Stack Tecnológico

- **Framework**: Next.js 15
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Componentes UI**: shadcn/ui (Radix UI)
- **Base de Datos**: MySQL
- **ORM**: Prisma
- **Autenticación**: NextAuth.js
- **Iconos**: Lucide React

## Próximos Pasos

Para expandir el proyecto, considera agregar:

1. **Funcionalidad de registro**: Crear página de registro que hashee contraseñas y cree usuarios
2. **Recuperación de contraseña**: Implementar flujo de reset de contraseña
3. **Módulos del dashboard**: Agregar funcionalidad real a usuarios, reportes, estadísticas
4. **API endpoints**: Crear APIs REST para operaciones CRUD
5. **Validación de formularios**: Integrar react-hook-form y zod
6. **Tests**: Agregar tests con Jest y React Testing Library
7. **Deploy**: Configurar para deploy en Vercel, Railway u otro servicio

## Licencia

Este proyecto es privado y propietario.
