# Configuración del Módulo de Honorarios

Este documento explica cómo configurar y utilizar el módulo de honorarios en el dashboard.

## Configuración Inicial

### 1. Sincronizar el Schema de Base de Datos

Primero, necesitas aplicar los cambios del schema de Prisma a tu base de datos:

```bash
npm run db:push
```

Este comando creará las siguientes tablas:
- `HonorariosNomenclador` - Almacena la información general del nomenclador (valor ASMENUT, vigencia, etc.)
- `HonorariosArea` - Áreas profesionales (consultorio, docencia, investigación, etc.)
- `HonorariosActividad` - Actividades específicas de cada área con sus valores

### 2. Cargar Datos Iniciales (Seed)

Una vez que el schema esté sincronizado, carga los datos iniciales del nomenclador:

```bash
npx tsx prisma/seed-honorarios.ts
```

Este script:
- Limpia datos existentes de honorarios
- Crea el nomenclador con la versión 2025-06
- Carga todas las áreas profesionales
- Carga todas las actividades con sus valores en ASMENUT y montos calculados

## Estructura de Datos

### HonorariosNomenclador
Almacena la metadata principal del nomenclador:
- `version`: Identificador único de la versión (ej: "2025-06")
- `fechaVigencia`: Fecha desde la cual es válido el nomenclador
- `valorAsmenut`: Valor monetario de una unidad ASMENUT
- `moneda`: Moneda utilizada (ARS)
- `activo`: Indica si este es el nomenclador activo
- `data`: JSON con conceptos y fuentes

### HonorariosArea
Representa cada área profesional:
- `codigo`: Identificador único (ej: "consultorio_privado")
- `nombre`: Nombre descriptivo del área
- `icono`: Icono de Lucide React para mostrar en la UI
- `orden`: Orden de visualización
- `activo`: Si está activa o no

### HonorariosActividad
Actividades específicas dentro de cada área:
- `areaId`: Referencia al área padre
- `codigo`: Identificador único dentro del área
- `descripcion`: Descripción de la actividad
- `unidadesAsmenut`: Cantidad de unidades ASMENUT
- `montoTotal`, `montoHora`, `montoDia`, `montoMensual`: Montos calculados
- `notas`: Array JSON con notas adicionales
- `subseccion`: Nombre de subsección si aplica
- `activo`: Si está activa o no

## API Endpoints

### GET /api/honorarios
Obtiene el nomenclador activo con todas las áreas y actividades.

**Respuesta:**
```json
{
  "metadata": {
    "entidad": "Asociación Sanjuanina de Nutrición",
    "valor_asmenut": 5000,
    "fecha_vigencia": "2025-06-01",
    "conceptos": { ... }
  },
  "areas": {
    "consultorio_privado": {
      "nombre": "Actividad Privada en Consultorio...",
      "actividades": { ... }
    }
  }
}
```

### PUT /api/honorarios
Actualiza el valor ASMENUT y recalcula automáticamente todos los montos.

**Requiere autenticación y rol admin**

**Body:**
```json
{
  "valorAsmenut": 6000,
  "fechaVigencia": "2025-09-01"
}
```

### PUT /api/honorarios/actividad/[id]
Actualiza una actividad específica.

**Requiere autenticación y rol admin**

**Body:**
```json
{
  "unidadesAsmenut": 7,
  "descripcion": "Nueva descripción",
  "notas": ["Nota 1", "Nota 2"]
}
```

### DELETE /api/honorarios/actividad/[id]
Desactiva una actividad (soft delete).

**Requiere autenticación y rol admin**

## Uso en el Dashboard

### Visualización
La página `/dashboard/honorarios` muestra:
- Valor actual de ASMENUT
- Fecha de vigencia
- Conceptos generales
- Pestañas organizadas por área profesional
- Lista de actividades con sus montos calculados

### Edición (Solo Administradores)

Los usuarios con rol `admin` pueden:

1. **Actualizar el valor ASMENUT:**
   - Clic en el botón de edición junto al valor ASMENUT
   - Ingresar el nuevo valor
   - Guardar (esto recalcula automáticamente todos los montos)

2. **Editar actividades individuales:**
   - Clic en el botón de edición en cualquier actividad
   - Modificar las unidades ASMENUT
   - Guardar (el monto se recalcula automáticamente)

## Cálculo de Montos

Los montos se calculan automáticamente según la fórmula:

```
Monto = Unidades ASMENUT × Valor ASMENUT
```

Cuando se actualiza el valor ASMENUT, todos los montos de todas las actividades se recalculan proporcionalmente.

## Mantenimiento

### Agregar una Nueva Área

1. Crear el área en la base de datos:
```ts
const nuevaArea = await prisma.honorariosArea.create({
  data: {
    codigo: 'nueva_area',
    nombre: 'Nombre de la Nueva Área',
    icono: 'IconName',
    orden: 10,
    activo: true
  }
})
```

2. Agregar actividades a la nueva área:
```ts
await prisma.honorariosActividad.create({
  data: {
    areaId: nuevaArea.id,
    codigo: 'actividad_1',
    descripcion: 'Descripción de la actividad',
    unidadesAsmenut: 5,
    montoTotal: 5 * valorAsmenut,
    activo: true
  }
})
```

### Crear una Nueva Versión del Nomenclador

Para mantener un historial de versiones:

1. Desactivar el nomenclador actual:
```ts
await prisma.honorariosNomenclador.updateMany({
  where: { activo: true },
  data: { activo: false }
})
```

2. Crear la nueva versión:
```ts
await prisma.honorariosNomenclador.create({
  data: {
    version: '2025-09',
    fechaVigencia: new Date('2025-09-01'),
    valorAsmenut: 6000,
    activo: true,
    // ... resto de datos
  }
})
```

3. Las áreas y actividades se mantienen y se actualizan según el nuevo valor ASMENUT.

## Troubleshooting

### Error: No hay nomenclador activo
**Solución:** Ejecuta el seed de honorarios:
```bash
npx tsx prisma/seed-honorarios.ts
```

### Error: Prisma engines no se pueden descargar
**Solución:** Configura la variable de entorno:
```bash
export PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING=1
npm run db:push
```

### Los montos no se actualizan
**Solución:** Verifica que el usuario tenga rol 'admin' y que el valor ASMENUT sea un número válido mayor a cero.

## Seguridad

- Solo usuarios con rol `admin` pueden editar honorarios
- La API valida la sesión usando NextAuth
- Los cambios se registran con timestamps en `updatedAt`
- Las eliminaciones son "soft delete" (se marca `activo: false`)

## Próximas Mejoras

Posibles mejoras futuras:
- [ ] Historial de cambios por actividad
- [ ] Exportación a PDF del nomenclador
- [ ] Comparación entre versiones
- [ ] Importación/exportación en formato Excel
- [ ] Notificaciones cuando se actualiza el valor ASMENUT
- [ ] Roles más granulares (editor, visualizador, etc.)
