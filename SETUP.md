# Guía de Configuración - System ASN

Esta guía te ayudará a configurar el proyecto desde cero.

## Paso 1: Instalar Dependencias

```bash
npm install
```

## Paso 2: Configurar MySQL

### 2.1 Instalar MySQL (si no lo tienes)

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql
```

**macOS (con Homebrew):**
```bash
brew install mysql
brew services start mysql
```

**Windows:**
Descarga e instala desde: https://dev.mysql.com/downloads/installer/

### 2.2 Crear la Base de Datos

Accede a MySQL:
```bash
mysql -u root -p
```

Crea la base de datos:
```sql
CREATE DATABASE systemasn;
EXIT;
```

## Paso 3: Configurar Variables de Entorno

El archivo `.env` ya está creado. **Solo necesitas actualizar la línea de DATABASE_URL** con tus credenciales de MySQL:

```env
DATABASE_URL="mysql://TU_USUARIO:TU_PASSWORD@localhost:3307/systemasn"
```

**Ejemplo con usuario root y password "mipassword":**
```env
DATABASE_URL="mysql://root:mipassword@localhost:3307/systemasn"
```

**Si no tienes password en root (común en desarrollo local):**
```env
DATABASE_URL="mysql://root@localhost:3307/systemasn"
```

> 📝 **Nota:** Este proyecto está configurado para usar el puerto **3307** de MySQL. Si tu MySQL está en el puerto estándar (3306), cambia el puerto en la URL de conexión.

Las demás variables ya están configuradas:
- `NEXTAUTH_URL` - URL de la aplicación
- `NEXTAUTH_SECRET` - Secret generado automáticamente

## Paso 4: Sincronizar Schema de Base de Datos

```bash
npm run db:push
```

Este comando:
- Crea las tablas en MySQL según el schema de Prisma
- Genera el cliente de Prisma

## Paso 5: Crear Usuarios de Prueba

```bash
npm run db:seed
```

Este comando creará 3 usuarios con diferentes roles:

### 🔴 SuperAdmin
- **Email:** superadmin@system.com
- **Password:** SuperAdmin123
- **Role:** superadmin

### 🟡 Admin
- **Email:** admin@system.com
- **Password:** Admin123
- **Role:** admin

### 🟢 User
- **Email:** user@system.com
- **Password:** User123
- **Role:** user

## Paso 6: Iniciar el Servidor

```bash
npm run dev
```

El servidor estará disponible en: http://localhost:3000

## Paso 7: Probar el Sistema

1. **Visita la página principal:** http://localhost:3000
2. **Navega por las páginas públicas:**
   - Inicio (/)
   - Conócenos (/conocenos)
   - Asóciate (/asociate)
   - Beneficios (/beneficios)
   - Noticias (/noticias)
   - Contacto (/contacto)

3. **Inicia sesión:** http://localhost:3000/login
   - Usa cualquiera de los 3 usuarios creados
   - Ejemplo: superadmin@system.com / SuperAdmin123

4. **Accede al Dashboard:** http://localhost:3000/dashboard
   - Explora las métricas
   - Navega por el sidebar
   - Verifica tu perfil en el header

## Comandos Útiles

```bash
# Desarrollo
npm run dev              # Iniciar servidor de desarrollo
npm run build            # Compilar para producción
npm start                # Iniciar servidor de producción

# Base de Datos
npm run db:push          # Sincronizar schema con BD
npm run db:studio        # Abrir Prisma Studio (GUI para BD)
npm run db:generate      # Generar cliente de Prisma
npm run db:seed          # Ejecutar seed (crear usuarios)

# Linting
npm run lint             # Ejecutar ESLint
```

## Solución de Problemas

### Error: "Cannot connect to database"
- Verifica que MySQL esté corriendo: `sudo systemctl status mysql`
- Verifica las credenciales en `.env`
- Asegúrate de que la base de datos `systemasn` exista

### Error: "Prisma Client not generated"
```bash
npm run db:generate
```

### Error al hacer seed: "Table doesn't exist"
```bash
npm run db:push
npm run db:seed
```

### Puerto 3000 en uso
```bash
# Cambiar puerto temporalmente
PORT=3001 npm run dev
```

## Gestión de Base de Datos con Prisma Studio

Para ver y editar datos visualmente:

```bash
npm run db:studio
```

Esto abrirá una interfaz web en http://localhost:5555 donde puedes:
- Ver todos los usuarios
- Editar datos
- Crear nuevos registros
- Eliminar registros

## Siguiente Pasos

Una vez configurado el sistema, puedes:

1. **Personalizar el contenido** de las páginas públicas
2. **Agregar más funcionalidad** al dashboard
3. **Crear nuevos módulos** (usuarios, reportes, etc.)
4. **Implementar registro de usuarios** desde el frontend
5. **Agregar más roles** y permisos personalizados

¡Tu sistema está listo para usar! 🚀
