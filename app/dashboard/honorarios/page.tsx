"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DollarSign,
  Calendar,
  Building2,
  User,
  Home,
  Heart,
  GraduationCap,
  FileSearch,
  TestTube,
  Package,
  Scale,
  ClipboardList,
  MessageSquare,
  Edit,
  Loader2
} from "lucide-react"
import { useSession } from "next-auth/react"

// Función para formatear moneda
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Componente para mostrar una actividad
interface ActividadProps {
  id?: string
  descripcion: string
  unidades_asmenut?: number
  monto_total?: number
  monto_hora?: number
  monto_dia?: number
  monto_mensual?: number
  monto_mensual_estimativo?: number
  notas?: string[]
  onEdit?: () => void
  canEdit?: boolean
}

function ActividadItem({
  id,
  descripcion,
  unidades_asmenut,
  monto_total,
  monto_hora,
  monto_dia,
  monto_mensual,
  monto_mensual_estimativo,
  notas,
  onEdit,
  canEdit
}: ActividadProps) {
  return (
    <div className="border rounded-lg p-4 space-y-2 relative">
      {canEdit && onEdit && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8"
          onClick={onEdit}
        >
          <Edit className="h-4 w-4" />
        </Button>
      )}
      <div className="flex justify-between items-start gap-4 pr-10">
        <div className="flex-1">
          <p className="font-medium text-sm">{descripcion}</p>
          {notas && notas.length > 0 && (
            <ul className="mt-2 space-y-1">
              {notas.map((nota, idx) => (
                <li key={idx} className="text-xs text-muted-foreground">• {nota}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="text-right space-y-1">
          {unidades_asmenut && (
            <Badge variant="outline" className="whitespace-nowrap">
              {unidades_asmenut} ASMENUT
            </Badge>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        {monto_total && (
          <div className="bg-primary/10 text-primary px-3 py-1 rounded-md font-semibold">
            Total: {formatCurrency(monto_total)}
          </div>
        )}
        {monto_hora && (
          <div className="bg-primary/10 text-primary px-3 py-1 rounded-md font-semibold">
            Por hora: {formatCurrency(monto_hora)}
          </div>
        )}
        {monto_dia && (
          <div className="bg-primary/10 text-primary px-3 py-1 rounded-md font-semibold">
            Por día: {formatCurrency(monto_dia)}
          </div>
        )}
        {monto_mensual && (
          <div className="bg-primary/10 text-primary px-3 py-1 rounded-md font-semibold">
            Mensual: {formatCurrency(monto_mensual)}
          </div>
        )}
        {monto_mensual_estimativo && (
          <div className="bg-primary/10 text-primary px-3 py-1 rounded-md font-semibold">
            Mensual estimativo: {formatCurrency(monto_mensual_estimativo)}
          </div>
        )}
      </div>
    </div>
  )
}

export default function HonorariosPage() {
  const { data: session } = useSession()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [editingMetadata, setEditingMetadata] = useState(false)
  const [editingActividad, setEditingActividad] = useState<any>(null)
  const [newValorAsmenut, setNewValorAsmenut] = useState("")
  const [saving, setSaving] = useState(false)

  const isAdmin = session?.user?.role === 'admin'

  useEffect(() => {
    fetchHonorarios()
  }, [])

  const fetchHonorarios = async () => {
    try {
      const response = await fetch('/api/honorarios')
      if (response.ok) {
        const result = await response.json()
        setData(result)
      }
    } catch (error) {
      console.error('Error al cargar honorarios:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateMetadata = async () => {
    if (!newValorAsmenut) return

    setSaving(true)
    try {
      const response = await fetch('/api/honorarios', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          valorAsmenut: parseInt(newValorAsmenut)
        })
      })

      if (response.ok) {
        await fetchHonorarios()
        setEditingMetadata(false)
        setNewValorAsmenut("")
      }
    } catch (error) {
      console.error('Error al actualizar metadata:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleUpdateActividad = async () => {
    if (!editingActividad) return

    setSaving(true)
    try {
      const response = await fetch(`/api/honorarios/actividad/${editingActividad._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          unidadesAsmenut: parseInt(editingActividad.unidades_asmenut)
        })
      })

      if (response.ok) {
        await fetchHonorarios()
        setEditingActividad(null)
      }
    } catch (error) {
      console.error('Error al actualizar actividad:', error)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!data) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No se pudieron cargar los datos de honorarios</p>
      </div>
    )
  }

  const { metadata, areas } = data

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Nomenclador de Honorarios</h1>
        <p className="text-muted-foreground mt-2">
          {metadata.tipo_documento} - {metadata.entidad}
        </p>
      </div>

      {/* Metadata Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor ASMENUT</CardTitle>
            <div className="flex gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              {isAdmin && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0"
                  onClick={() => {
                    setNewValorAsmenut(metadata.valor_asmenut.toString())
                    setEditingMetadata(true)
                  }}
                >
                  <Edit className="h-3 w-3" />
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(metadata.valor_asmenut)}</div>
            <p className="text-xs text-muted-foreground mt-1">{metadata.moneda}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vigencia desde</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Date(metadata.fecha_vigencia).toLocaleDateString('es-AR', {
                month: 'long',
                year: 'numeric'
              })}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Actualización trimestral</p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Información importante</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{metadata.conceptos?.nota_importante}</p>
          </CardContent>
        </Card>
      </div>

      {/* Conceptos */}
      {metadata.conceptos && (
        <Card>
          <CardHeader>
            <CardTitle>Conceptos Generales</CardTitle>
            <CardDescription>Definiciones y fórmulas de cálculo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="font-semibold text-sm mb-1">Honorario Mínimo Ético:</p>
              <p className="text-sm text-muted-foreground">{metadata.conceptos.honorario_minimo_etico}</p>
            </div>
            <Separator />
            <div>
              <p className="font-semibold text-sm mb-1">Unidad ASMENUT:</p>
              <p className="text-sm text-muted-foreground">{metadata.conceptos.unidad_asmenut}</p>
            </div>
            <Separator />
            <div>
              <p className="font-semibold text-sm mb-1">Fórmula de Cálculo:</p>
              <p className="text-sm text-muted-foreground font-mono bg-muted px-3 py-2 rounded">
                {metadata.conceptos.formula_calculo}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Áreas de Actividad */}
      <Card>
        <CardHeader>
          <CardTitle>Áreas de Actividad Profesional</CardTitle>
          <CardDescription>Honorarios mínimos por tipo de actividad</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={Object.keys(areas)[0]} className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto gap-2">
              {Object.entries(areas).slice(0, 8).map(([codigo, area]: [string, any]) => (
                <TabsTrigger key={codigo} value={codigo} className="text-xs">
                  {area.nombre}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(areas).map(([codigo, area]: [string, any]) => (
              <TabsContent key={codigo} value={codigo} className="space-y-4 mt-4">
                <div>
                  <h3 className="font-semibold text-lg mb-4">{area.nombre}</h3>

                  {/* Actividades directas */}
                  {area.actividades && (
                    <div className="grid gap-3 mb-6">
                      {Object.entries(area.actividades).map(([actCodigo, actividad]: [string, any]) => (
                        <ActividadItem
                          key={actCodigo}
                          id={actividad._id}
                          {...actividad}
                          canEdit={isAdmin}
                          onEdit={() => setEditingActividad({ ...actividad, codigo: actCodigo })}
                        />
                      ))}
                    </div>
                  )}

                  {/* Subsecciones */}
                  {area.subsecciones && Object.entries(area.subsecciones).map(([subCodigo, subseccion]: [string, any]) => (
                    <div key={subCodigo} className="mb-6">
                      <h4 className="font-semibold mb-3">{subseccion.nombre}</h4>
                      <div className="grid gap-3">
                        {Object.entries(subseccion.actividades || {}).map(([actCodigo, actividad]: [string, any]) => (
                          <ActividadItem
                            key={actCodigo}
                            id={actividad._id}
                            {...actividad}
                            canEdit={isAdmin}
                            onEdit={() => setEditingActividad({ ...actividad, codigo: actCodigo })}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Fuentes */}
      {metadata.fuentes && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Fuentes de Información</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {metadata.fuentes.map((fuente: string, idx: number) => (
                <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                  <FileSearch className="h-4 w-4" />
                  {fuente.startsWith('http') ? (
                    <a href={fuente} target="_blank" rel="noopener noreferrer" className="hover:underline text-primary">
                      {fuente}
                    </a>
                  ) : (
                    <span>{fuente}</span>
                  )}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Dialog para editar metadata */}
      <Dialog open={editingMetadata} onOpenChange={setEditingMetadata}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Actualizar Valor ASMENUT</DialogTitle>
            <DialogDescription>
              Modifica el valor base de ASMENUT. Esto recalculará automáticamente todos los montos.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="valor">Nuevo Valor ASMENUT</Label>
              <Input
                id="valor"
                type="number"
                value={newValorAsmenut}
                onChange={(e) => setNewValorAsmenut(e.target.value)}
                placeholder="5000"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingMetadata(false)}>
              Cancelar
            </Button>
            <Button onClick={handleUpdateMetadata} disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : (
                'Guardar'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog para editar actividad */}
      <Dialog open={!!editingActividad} onOpenChange={() => setEditingActividad(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Actividad</DialogTitle>
            <DialogDescription>
              Modifica las unidades ASMENUT de esta actividad.
            </DialogDescription>
          </DialogHeader>
          {editingActividad && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Descripción</Label>
                <p className="text-sm text-muted-foreground">{editingActividad.descripcion}</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="unidades">Unidades ASMENUT</Label>
                <Input
                  id="unidades"
                  type="number"
                  value={editingActividad.unidades_asmenut}
                  onChange={(e) => setEditingActividad({
                    ...editingActividad,
                    unidades_asmenut: e.target.value
                  })}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingActividad(null)}>
              Cancelar
            </Button>
            <Button onClick={handleUpdateActividad} disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : (
                'Guardar'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
