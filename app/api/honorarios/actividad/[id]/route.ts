import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// PUT - Actualizar una actividad específica
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions)

    if (!session || (session.user?.role !== 'admin' && session.user?.role !== 'superadmin')) {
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
      notas,
      subseccion,
      codigo
    } = body

    // Obtener el valor ASMENUT actual para recalcular montos
    const nomenclador = await prisma.honorariosNomenclador.findFirst({
      where: { activo: true }
    })

    if (!nomenclador) {
      return NextResponse.json({ error: 'No hay nomenclador activo' }, { status: 404 })
    }

    const updateData: any = {
      updatedAt: new Date()
    }

    if (descripcion !== undefined) updateData.descripcion = descripcion
    if (codigo !== undefined) updateData.codigo = codigo
    if (subseccion !== undefined) updateData.subseccion = subseccion
    if (notas !== undefined) updateData.notas = notas

    // Si se actualizan las unidades ASMENUT, recalcular montos
    if (unidadesAsmenut !== undefined) {
      updateData.unidadesAsmenut = unidadesAsmenut

      // Recalcular montos basados en el nuevo valor de unidades ASMENUT
      if (montoTotal !== null) updateData.montoTotal = unidadesAsmenut * nomenclador.valorAsmenut
      if (montoHora !== null) updateData.montoHora = Math.round(unidadesAsmenut * nomenclador.valorAsmenut)
      if (montoDia !== null) updateData.montoDia = Math.round(unidadesAsmenut * nomenclador.valorAsmenut)
      if (montoMensual !== null) updateData.montoMensual = Math.round(unidadesAsmenut * nomenclador.valorAsmenut)
      if (montoMensualEstimativo !== null) updateData.montoMensualEstimativo = Math.round(unidadesAsmenut * nomenclador.valorAsmenut)
    }

    // Permitir actualización manual de montos específicos
    if (montoTotal !== undefined && unidadesAsmenut === undefined) updateData.montoTotal = montoTotal
    if (montoHora !== undefined && unidadesAsmenut === undefined) updateData.montoHora = montoHora
    if (montoDia !== undefined && unidadesAsmenut === undefined) updateData.montoDia = montoDia
    if (montoMensual !== undefined && unidadesAsmenut === undefined) updateData.montoMensual = montoMensual
    if (montoMensualEstimativo !== undefined && unidadesAsmenut === undefined) updateData.montoMensualEstimativo = montoMensualEstimativo

    const actividad = await prisma.honorariosActividad.update({
      where: { id },
      data: updateData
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
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions)

    if (!session || (session.user?.role !== 'admin' && session.user?.role !== 'superadmin')) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const actividad = await prisma.honorariosActividad.update({
      where: { id },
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
