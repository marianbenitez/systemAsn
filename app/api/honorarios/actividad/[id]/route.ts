import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// PUT - Actualizar una actividad específica
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const {
      descripcion,
      unidadesAsmenut,
      montoTotal,
      montoHora,
      montoDia,
      montoMensual,
      montoMensualEstimativo,
      notas
    } = body

    const actividad = await prisma.honorariosActividad.update({
      where: { id: params.id },
      data: {
        ...(descripcion !== undefined && { descripcion }),
        ...(unidadesAsmenut !== undefined && { unidadesAsmenut }),
        ...(montoTotal !== undefined && { montoTotal }),
        ...(montoHora !== undefined && { montoHora }),
        ...(montoDia !== undefined && { montoDia }),
        ...(montoMensual !== undefined && { montoMensual }),
        ...(montoMensualEstimativo !== undefined && { montoMensualEstimativo }),
        ...(notas !== undefined && { notas }),
        updatedAt: new Date()
      }
    })

    return NextResponse.json(actividad)
  } catch (error) {
    console.error('Error al actualizar actividad:', error)
    return NextResponse.json(
      { error: 'Error al actualizar actividad' },
      { status: 500 }
    )
  }
}

// DELETE - Desactivar una actividad (soft delete)
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const actividad = await prisma.honorariosActividad.update({
      where: { id: params.id },
      data: {
        activo: false,
        updatedAt: new Date()
      }
    })

    return NextResponse.json(actividad)
  } catch (error) {
    console.error('Error al desactivar actividad:', error)
    return NextResponse.json(
      { error: 'Error al desactivar actividad' },
      { status: 500 }
    )
  }
}
