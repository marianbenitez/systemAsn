import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// PUT - Actualizar un área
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
    const { nombre, descripcion, icono, orden } = body

    const updateData: any = {
      updatedAt: new Date()
    }

    if (nombre !== undefined) updateData.nombre = nombre
    if (descripcion !== undefined) updateData.descripcion = descripcion
    if (icono !== undefined) updateData.icono = icono
    if (orden !== undefined) updateData.orden = orden

    const area = await prisma.honorariosArea.update({
      where: { id },
      data: updateData
    })

    return NextResponse.json(area)
  } catch (error) {
    console.error('Error al actualizar área:', error)
    return NextResponse.json(
      { error: 'Error al actualizar área' },
      { status: 500 }
    )
  }
}
