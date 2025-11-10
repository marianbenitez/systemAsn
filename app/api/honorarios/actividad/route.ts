import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// POST - Crear una nueva actividad
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || (session.user?.role !== 'admin' && session.user?.role !== 'superadmin')) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const {
      areaId,
      codigo,
      descripcion,
      unidadesAsmenut,
      subseccion,
      notas
    } = body

    // Validar campos requeridos
    if (!areaId || !codigo || !descripcion || unidadesAsmenut === undefined) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos: areaId, codigo, descripcion, unidadesAsmenut' },
        { status: 400 }
      )
    }

    // Obtener el valor ASMENUT actual para calcular montos
    const nomenclador = await prisma.honorariosNomenclador.findFirst({
      where: { activo: true }
    })

    if (!nomenclador) {
      return NextResponse.json({ error: 'No hay nomenclador activo' }, { status: 404 })
    }

    // Calcular el monto total basado en unidades ASMENUT
    const montoTotal = unidadesAsmenut * nomenclador.valorAsmenut

    // Obtener el máximo orden actual en el área
    const maxOrden = await prisma.honorariosActividad.aggregate({
      where: { areaId },
      _max: { orden: true }
    })

    const actividad = await prisma.honorariosActividad.create({
      data: {
        areaId,
        codigo,
        descripcion,
        unidadesAsmenut,
        montoTotal,
        subseccion: subseccion || null,
        notas: notas || null,
        orden: (maxOrden._max.orden || 0) + 1,
        activo: true
      }
    })

    return NextResponse.json(actividad, { status: 201 })
  } catch (error) {
    console.error('Error al crear actividad:', error)
    return NextResponse.json(
      { error: 'Error al crear actividad' },
      { status: 500 }
    )
  }
}
