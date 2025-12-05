import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET - Obtener el nomenclador activo con todas las áreas y actividades
export async function GET() {
  try {
    // Obtener el nomenclador activo
    const nomenclador = await prisma.honorariosNomenclador.findFirst({
      where: { activo: true },
      orderBy: { fechaVigencia: 'desc' }
    })

    if (!nomenclador) {
      return NextResponse.json({ error: 'No hay nomenclador activo' }, { status: 404 })
    }

    // Obtener todas las áreas con sus actividades
    const areas = await prisma.honorariosArea.findMany({
      where: { activo: true },
      include: {
        actividades: {
          where: { activo: true },
          orderBy: { orden: 'asc' }
        }
      },
      orderBy: { orden: 'asc' }
    })

    // Formatear la respuesta en el formato esperado
    const response = {
      metadata: {
        entidad: nomenclador.entidad,
        tipo_documento: nomenclador.tipoDocumento,
        fecha_vigencia: nomenclador.fechaVigencia,
        valor_asmenut: nomenclador.valorAsmenut,
        moneda: nomenclador.moneda,
        periodo_actualizacion: nomenclador.periodoActualizacion,
        version: nomenclador.version,
        ...(nomenclador.data as any)
      },
      areas: areas.reduce<Record<string, any>>((acc, area) => {
        // Agrupar actividades por subsección
        const actividadesPorSubseccion: Record<string, any> = {}

        area.actividades.forEach(act => {
          const actividad = {
            descripcion: act.descripcion,
            unidades_asmenut: act.unidadesAsmenut,
            ...(act.montoTotal && { monto_total: act.montoTotal }),
            ...(act.montoHora && { monto_hora: act.montoHora }),
            ...(act.montoDia && { monto_dia: act.montoDia }),
            ...(act.montoMensual && { monto_mensual: act.montoMensual }),
            ...(act.montoMensualEstimativo && { monto_mensual_estimativo: act.montoMensualEstimativo }),
            ...(act.notas && { notas: act.notas }),
            _id: act.id // Agregamos el ID para futuras ediciones
          }

          if (act.subseccion) {
            if (!actividadesPorSubseccion[act.subseccion]) {
              actividadesPorSubseccion[act.subseccion] = {}
            }
            actividadesPorSubseccion[act.subseccion][act.codigo] = actividad
          } else {
            actividadesPorSubseccion[act.codigo] = actividad
          }
        })

        // Construir la estructura del área
        const areaData: any = {
          nombre: area.nombre,
          ...(area.descripcion && { descripcion: area.descripcion }),
          _id: area.id
        }

        // Si hay subsecciones, usar estructura anidada
        const tieneSubsecciones = area.actividades.some(act => act.subseccion)

        if (tieneSubsecciones) {
          const subsecciones: Record<string, any> = {}
          const actividadesDirectas: Record<string, any> = {}

          area.actividades.forEach(act => {
            const actividad = {
              descripcion: act.descripcion,
              unidades_asmenut: act.unidadesAsmenut,
              ...(act.montoTotal && { monto_total: act.montoTotal }),
              ...(act.montoHora && { monto_hora: act.montoHora }),
              ...(act.montoDia && { monto_dia: act.montoDia }),
              ...(act.montoMensual && { monto_mensual: act.montoMensual }),
              ...(act.montoMensualEstimativo && { monto_mensual_estimativo: act.montoMensualEstimativo }),
              ...(act.notas && { notas: act.notas }),
              _id: act.id
            }

            if (act.subseccion) {
              if (!subsecciones[act.subseccion]) {
                subsecciones[act.subseccion] = {
                  nombre: act.subseccion,
                  actividades: {}
                }
              }
              subsecciones[act.subseccion].actividades[act.codigo] = actividad
            } else {
              actividadesDirectas[act.codigo] = actividad
            }
          })

          if (Object.keys(actividadesDirectas).length > 0) {
            areaData.actividades = actividadesDirectas
          }

          if (Object.keys(subsecciones).length > 0) {
            areaData.subsecciones = subsecciones
          }
        } else {
          areaData.actividades = actividadesPorSubseccion
        }

        acc[area.codigo] = areaData
        return acc
      }, {} as Record<string, any>)
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error al obtener honorarios:', error)
    return NextResponse.json(
      { error: 'Error al obtener honorarios' },
      { status: 500 }
    )
  }
}

// PUT - Actualizar metadata del nomenclador (requiere autenticación)
export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || (session.user?.role !== 'admin' && session.user?.role !== 'superadmin')) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const {
      valorAsmenut,
      fechaVigencia,
      entidad,
      tipoDocumento,
      periodoActualizacion,
      moneda
    } = body

    // Obtener el nomenclador activo
    const nomenclador = await prisma.honorariosNomenclador.findFirst({
      where: { activo: true }
    })

    if (!nomenclador) {
      return NextResponse.json({ error: 'No hay nomenclador activo' }, { status: 404 })
    }

    // Construir objeto de actualización
    const updateData: any = {
      updatedAt: new Date()
    }

    if (valorAsmenut !== undefined) updateData.valorAsmenut = valorAsmenut
    if (fechaVigencia !== undefined) updateData.fechaVigencia = new Date(fechaVigencia)
    if (entidad !== undefined) updateData.entidad = entidad
    if (tipoDocumento !== undefined) updateData.tipoDocumento = tipoDocumento
    if (periodoActualizacion !== undefined) updateData.periodoActualizacion = periodoActualizacion
    if (moneda !== undefined) updateData.moneda = moneda

    // Actualizar el nomenclador
    const updated = await prisma.honorariosNomenclador.update({
      where: { id: nomenclador.id },
      data: updateData
    })

    // Si cambió el valor ASMENUT, recalcular todos los montos
    if (valorAsmenut && valorAsmenut !== nomenclador.valorAsmenut) {
      const actividades = await prisma.honorariosActividad.findMany()
      const ratio = valorAsmenut / nomenclador.valorAsmenut

      for (const act of actividades) {
        await prisma.honorariosActividad.update({
          where: { id: act.id },
          data: {
            montoTotal: act.montoTotal ? Math.round(act.montoTotal * ratio) : null,
            montoHora: act.montoHora ? Math.round(act.montoHora * ratio) : null,
            montoDia: act.montoDia ? Math.round(act.montoDia * ratio) : null,
            montoMensual: act.montoMensual ? Math.round(act.montoMensual * ratio) : null,
            montoMensualEstimativo: act.montoMensualEstimativo ? Math.round(act.montoMensualEstimativo * ratio) : null
          }
        })
      }
    }

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Error al actualizar nomenclador:', error)
    return NextResponse.json(
      { error: 'Error al actualizar nomenclador' },
      { status: 500 }
    )
  }
}
