"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DollarSign,
  Calendar,
  FileSearch,
  Loader2,
  Info,
  ChevronDown,
  Building,
  GraduationCap,
  Briefcase,
  Home as HomeIcon,
  Heart,
  TestTube,
  Package,
  Scale,
  ClipboardList,
  MessageSquare,
  User,
  Hospital,
  Factory
} from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

// Función para formatear moneda
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Mapeo de iconos por área
const areaIcons: Record<string, any> = {
  consultorio_privado: User,
  discapacidad_tca: Heart,
  atencion_domicilio: HomeIcon,
  instituciones_privadas: Building,
  empresas_industriales: Factory,
  organismos_publicos: Building,
  instituciones_salud_privadas: Hospital,
  docencia: GraduationCap,
  investigacion: TestTube,
  direccion_tecnica_alimentos: Package,
  peritajes: Scale,
  encuestas_alimentarias: ClipboardList,
  comunicacion: MessageSquare
}

// Componente para mostrar una actividad
interface ActividadProps {
  descripcion: string
  unidades_asmenut?: number
  monto_total?: number
  monto_hora?: number
  monto_dia?: number
  monto_mensual?: number
  monto_mensual_estimativo?: number
  notas?: string[]
}

function ActividadItem({
  descripcion,
  unidades_asmenut,
  monto_total,
  monto_hora,
  monto_dia,
  monto_mensual,
  monto_mensual_estimativo,
  notas
}: ActividadProps) {
  return (
    <div className="bg-gradient-to-br from-background to-muted/20 rounded-lg p-4 space-y-3 border border-border/50 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <p className="font-medium text-base leading-relaxed">{descripcion}</p>
          {notas && notas.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {notas.map((nota, idx) => (
                <li key={idx} className="text-xs text-muted-foreground flex gap-2">
                  <span className="text-primary">•</span>
                  <span>{nota}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="text-right space-y-1">
          {unidades_asmenut && (
            <Badge variant="secondary" className="whitespace-nowrap font-semibold">
              {unidades_asmenut} ASMENUT
            </Badge>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 text-sm pt-2 border-t border-border/50">
        {monto_total && (
          <div className="bg-primary/15 text-primary px-3 py-1.5 rounded-full font-semibold text-sm">
            {formatCurrency(monto_total)}
          </div>
        )}
        {monto_hora && (
          <div className="bg-primary/10 text-primary px-3 py-1.5 rounded-full font-medium text-sm">
            Por hora: {formatCurrency(monto_hora)}
          </div>
        )}
        {monto_dia && (
          <div className="bg-primary/10 text-primary px-3 py-1.5 rounded-full font-medium text-sm">
            Por día: {formatCurrency(monto_dia)}
          </div>
        )}
        {monto_mensual && (
          <div className="bg-primary/10 text-primary px-3 py-1.5 rounded-full font-medium text-sm">
            Mensual: {formatCurrency(monto_mensual)}
          </div>
        )}
        {monto_mensual_estimativo && (
          <div className="bg-primary/10 text-primary px-3 py-1.5 rounded-full font-medium text-sm">
            Est. mensual: {formatCurrency(monto_mensual_estimativo)}
          </div>
        )}
      </div>
    </div>
  )
}

export default function HonorariosPublicPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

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

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center h-96 space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="text-muted-foreground">Cargando nomenclador de honorarios...</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center py-12 space-y-4">
          <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center">
            <FileSearch className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-lg">No se pudieron cargar los datos de honorarios</p>
          <p className="text-sm text-muted-foreground">Por favor, intenta nuevamente más tarde.</p>
        </div>
      </div>
    )
  }

  const { metadata, areas } = data

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Nomenclador de Honorarios
          </h1>
          <p className="text-xl text-muted-foreground">
            {metadata.tipo_documento}
          </p>
          <p className="text-lg font-medium text-foreground/80">
            {metadata.entidad}
          </p>
        </div>

        {/* Metadata Cards */}
        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          <Card className="border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Valor ASMENUT</CardTitle>
              <DollarSign className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{formatCurrency(metadata.valor_asmenut)}</div>
              <p className="text-sm text-muted-foreground mt-2">{metadata.moneda}</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Vigente desde</CardTitle>
              <Calendar className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Date(metadata.fecha_vigencia).toLocaleDateString('es-AR', {
                  month: 'long',
                  year: 'numeric'
                })}
              </div>
              <p className="text-sm text-muted-foreground mt-2">{metadata.periodo_actualizacion}</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Información</CardTitle>
              <Info className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {metadata.conceptos?.nota_importante?.substring(0, 100)}...
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Conceptos */}
        {metadata.conceptos && (
          <Card className="max-w-5xl mx-auto shadow-lg border-primary/10">
            <CardHeader>
              <CardTitle className="text-2xl">Conceptos Generales</CardTitle>
              <CardDescription className="text-base">Definiciones y fórmulas de cálculo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="font-semibold text-sm mb-2 text-primary">Honorario Mínimo Ético</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{metadata.conceptos.honorario_minimo_etico}</p>
              </div>
              <Separator />
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="font-semibold text-sm mb-2 text-primary">Unidad ASMENUT</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{metadata.conceptos.unidad_asmenut}</p>
              </div>
              <Separator />
              <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                <p className="font-semibold text-sm mb-2 text-primary">Fórmula de Cálculo</p>
                <p className="text-sm font-mono bg-background px-4 py-3 rounded border">
                  {metadata.conceptos.formula_calculo}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Áreas de Actividad - Usando Accordion para mejor UX móvil */}
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold">Áreas de Actividad Profesional</h2>
            <p className="text-muted-foreground">Honorarios mínimos por tipo de actividad</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {Object.entries(areas).map(([codigo, area]: [string, any], index) => {
              const Icon = areaIcons[codigo] || Briefcase
              return (
                <AccordionItem
                  key={codigo}
                  value={codigo}
                  className="border rounded-lg shadow-md hover:shadow-lg transition-all bg-card overflow-hidden"
                >
                  <AccordionTrigger className="hover:no-underline px-6 py-4 hover:bg-muted/50">
                    <div className="flex items-center gap-3 text-left">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="font-semibold text-lg">{area.nombre}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-2">
                    <div className="space-y-4">
                      {/* Actividades directas */}
                      {area.actividades && (
                        <div className="grid gap-4">
                          {Object.entries(area.actividades).map(([actCodigo, actividad]: [string, any]) => (
                            <ActividadItem key={actCodigo} {...actividad} />
                          ))}
                        </div>
                      )}

                      {/* Subsecciones */}
                      {area.subsecciones && Object.entries(area.subsecciones).map(([subCodigo, subseccion]: [string, any]) => (
                        <div key={subCodigo} className="mt-6">
                          <h4 className="font-semibold text-base mb-4 pb-2 border-b flex items-center gap-2">
                            <ChevronDown className="h-4 w-4 text-primary" />
                            {subseccion.nombre}
                          </h4>
                          <div className="grid gap-4">
                            {Object.entries(subseccion.actividades || {}).map(([actCodigo, actividad]: [string, any]) => (
                              <ActividadItem key={actCodigo} {...actividad} />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </div>

        {/* Fuentes */}
        {metadata.fuentes && (
          <Card className="max-w-5xl mx-auto shadow-lg border-primary/10">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileSearch className="h-5 w-5 text-primary" />
                Fuentes de Información
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {metadata.fuentes.map((fuente: string, idx: number) => (
                  <li key={idx} className="text-sm text-muted-foreground flex items-start gap-3 bg-muted/30 p-3 rounded-lg">
                    <FileSearch className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                    {fuente.startsWith('http') ? (
                      <a
                        href={fuente}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline text-primary font-medium hover:text-primary/80 transition-colors break-all"
                      >
                        {fuente}
                      </a>
                    ) : (
                      <span className="break-all">{fuente}</span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground mt-4 text-center">
                Última actualización: {new Date(metadata.fecha_vigencia).toLocaleDateString('es-AR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </p>
            </CardContent>
          </Card>
        )}

        {/* CTA Footer */}
        <div className="max-w-3xl mx-auto text-center space-y-4 py-8">
          <div className="bg-primary/5 rounded-xl p-8 border border-primary/20">
            <h3 className="text-2xl font-semibold mb-3">¿Querés asociarte?</h3>
            <p className="text-muted-foreground mb-6">
              Conocé todos los beneficios de ser parte de la Asociación Sanjuanina de Nutrición
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="/asociate"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
              >
                Asociarme ahora
              </a>
              <a
                href="/beneficios"
                className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                Ver beneficios
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
