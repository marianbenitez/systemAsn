import { PrismaClient } from '@prisma/client'
import { honorariosData } from '../lib/honorarios-data'

const prisma = new PrismaClient()

// Mapeo de iconos para cada área
const areaIcons: Record<string, string> = {
  consultorio_privado: 'User',
  discapacidad_tca: 'Heart',
  atencion_domicilio: 'Home',
  instituciones_privadas: 'Building2',
  empresas_industriales: 'Factory',
  organismos_publicos: 'Landmark',
  instituciones_salud_privadas: 'Hospital',
  docencia: 'GraduationCap',
  investigacion: 'TestTube',
  direccion_tecnica_alimentos: 'Package',
  peritajes: 'Scale',
  encuestas_alimentarias: 'ClipboardList',
  comunicacion: 'MessageSquare'
}

async function main() {
  console.log('Iniciando seed de honorarios...')

  // Limpiar datos existentes
  console.log('Limpiando datos existentes...')
  await prisma.honorariosActividad.deleteMany()
  await prisma.honorariosArea.deleteMany()
  await prisma.honorariosNomenclador.deleteMany()

  // Crear el nomenclador principal
  console.log('Creando nomenclador principal...')
  const nomenclador = await prisma.honorariosNomenclador.create({
    data: {
      version: '2025-06',
      fechaVigencia: new Date(honorariosData.metadata.fecha_vigencia),
      valorAsmenut: honorariosData.metadata.valor_asmenut,
      moneda: honorariosData.metadata.moneda,
      periodoActualizacion: honorariosData.metadata.periodo_actualizacion,
      entidad: honorariosData.metadata.entidad,
      tipoDocumento: honorariosData.metadata.tipo_documento,
      activo: true,
      data: {
        conceptos: honorariosData.conceptos,
        fuentes: honorariosData.metadata.fuentes
      }
    }
  })

  console.log(`Nomenclador creado: ${nomenclador.id}`)

  // Crear áreas y actividades
  let orden = 0
  for (const [codigo, areaData] of Object.entries(honorariosData.areas as Record<string, any>)) {
    console.log(`Creando área: ${areaData.nombre}`)

    const area = await prisma.honorariosArea.create({
      data: {
        codigo,
        nombre: areaData.nombre,
        icono: areaIcons[codigo] || 'FileText',
        orden: orden++,
        activo: true
      }
    })

    // Procesar actividades
    let actividadOrden = 0

    // Procesar actividades directas
    if ('actividades' in areaData && areaData.actividades) {
      for (const [actCodigo, actividad] of Object.entries(areaData.actividades as Record<string, any>)) {
        await prisma.honorariosActividad.create({
          data: {
            areaId: area.id,
            codigo: actCodigo,
            descripcion: actividad.descripcion,
            unidadesAsmenut: actividad.unidades_asmenut || 0,
            montoTotal: actividad.monto_total || null,
            montoHora: actividad.monto_hora || null,
            montoDia: actividad.monto_dia || null,
            montoMensual: actividad.monto_mensual || null,
            montoMensualEstimativo: actividad.monto_mensual_estimativo || null,
            notas: actividad.notas || null,
            subseccion: null,
            orden: actividadOrden++,
            activo: true
          }
        })
      }
    }

    // Procesar subsecciones (para áreas complejas)
    if ('subsecciones' in areaData && areaData.subsecciones) {
      for (const [subCodigo, subseccion] of Object.entries(areaData.subsecciones as Record<string, any>)) {
        if (subseccion.actividades) {
          for (const [actCodigo, actividad] of Object.entries(subseccion.actividades as Record<string, any>)) {
            await prisma.honorariosActividad.create({
              data: {
                areaId: area.id,
                codigo: `${subCodigo}_${actCodigo}`,
                descripcion: actividad.descripcion,
                unidadesAsmenut: actividad.unidades_asmenut || 0,
                montoTotal: actividad.monto_total || null,
                montoHora: actividad.monto_hora || null,
                montoDia: actividad.monto_dia || null,
                montoMensual: actividad.monto_mensual || null,
                montoMensualEstimativo: actividad.monto_mensual_estimativo || null,
                notas: actividad.notas || null,
                subseccion: subseccion.nombre,
                orden: actividadOrden++,
                activo: true
              }
            })
          }
        }
      }
    }

    // Procesar gestion_servicios (para instituciones_privadas)
    if ('gestion_servicios' in areaData && areaData.gestion_servicios) {
      for (const [actCodigo, actividad] of Object.entries(areaData.gestion_servicios as Record<string, any>)) {
        await prisma.honorariosActividad.create({
          data: {
            areaId: area.id,
            codigo: `gestion_${actCodigo}`,
            descripcion: actividad.descripcion,
            unidadesAsmenut: actividad.unidades_asmenut || 0,
            montoTotal: actividad.monto_total || null,
            montoHora: actividad.monto_hora || null,
            montoDia: actividad.monto_dia || null,
            montoMensual: actividad.monto_mensual || null,
            montoMensualEstimativo: actividad.monto_mensual_estimativo || null,
            notas: actividad.notas || null,
            subseccion: 'Gestión de Servicios',
            orden: actividadOrden++,
            activo: true
          }
        })
      }
    }

    console.log(`Área ${areaData.nombre} creada con ${actividadOrden} actividades`)
  }

  console.log('Seed completado exitosamente!')
}

main()
  .catch((e) => {
    console.error('Error durante el seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
