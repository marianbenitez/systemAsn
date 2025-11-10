"use client"

import { honorariosData } from "@/lib/honorarios-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  MessageSquare
} from "lucide-react"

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
    <div className="border rounded-lg p-4 space-y-2">
      <div className="flex justify-between items-start gap-4">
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
  const { metadata, conceptos, areas } = honorariosData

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
            <DollarSign className="h-4 w-4 text-muted-foreground" />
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
            <p className="text-sm text-muted-foreground">{conceptos.nota_importante}</p>
          </CardContent>
        </Card>
      </div>

      {/* Conceptos */}
      <Card>
        <CardHeader>
          <CardTitle>Conceptos Generales</CardTitle>
          <CardDescription>Definiciones y fórmulas de cálculo</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="font-semibold text-sm mb-1">Honorario Mínimo Ético:</p>
            <p className="text-sm text-muted-foreground">{conceptos.honorario_minimo_etico}</p>
          </div>
          <Separator />
          <div>
            <p className="font-semibold text-sm mb-1">Unidad ASMENUT:</p>
            <p className="text-sm text-muted-foreground">{conceptos.unidad_asmenut}</p>
          </div>
          <Separator />
          <div>
            <p className="font-semibold text-sm mb-1">Fórmula de Cálculo:</p>
            <p className="text-sm text-muted-foreground font-mono bg-muted px-3 py-2 rounded">
              {conceptos.formula_calculo}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Áreas de Actividad */}
      <Card>
        <CardHeader>
          <CardTitle>Áreas de Actividad Profesional</CardTitle>
          <CardDescription>Honorarios mínimos por tipo de actividad</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="consultorio_privado" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto gap-2">
              <TabsTrigger value="consultorio_privado" className="text-xs">
                <User className="h-3 w-3 mr-1" />
                Consultorio
              </TabsTrigger>
              <TabsTrigger value="discapacidad_tca" className="text-xs">
                <Heart className="h-3 w-3 mr-1" />
                Discapacidad/TCA
              </TabsTrigger>
              <TabsTrigger value="atencion_domicilio" className="text-xs">
                <Home className="h-3 w-3 mr-1" />
                Domicilio
              </TabsTrigger>
              <TabsTrigger value="instituciones" className="text-xs">
                <Building2 className="h-3 w-3 mr-1" />
                Instituciones
              </TabsTrigger>
              <TabsTrigger value="docencia" className="text-xs">
                <GraduationCap className="h-3 w-3 mr-1" />
                Docencia
              </TabsTrigger>
              <TabsTrigger value="investigacion" className="text-xs">
                <TestTube className="h-3 w-3 mr-1" />
                Investigación
              </TabsTrigger>
              <TabsTrigger value="alimentos" className="text-xs">
                <Package className="h-3 w-3 mr-1" />
                Alimentos
              </TabsTrigger>
              <TabsTrigger value="otros" className="text-xs">
                <ClipboardList className="h-3 w-3 mr-1" />
                Otros
              </TabsTrigger>
            </TabsList>

            {/* Consultorio Privado */}
            <TabsContent value="consultorio_privado" className="space-y-4 mt-4">
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.consultorio_privado.nombre}</h3>
                <div className="grid gap-3">
                  {Object.entries(areas.consultorio_privado.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Discapacidad/TCA */}
            <TabsContent value="discapacidad_tca" className="space-y-4 mt-4">
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.discapacidad_tca.nombre}</h3>
                <div className="grid gap-3">
                  {Object.entries(areas.discapacidad_tca.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Atención Domicilio */}
            <TabsContent value="atencion_domicilio" className="space-y-4 mt-4">
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.atencion_domicilio.nombre}</h3>
                <div className="grid gap-3">
                  {Object.entries(areas.atencion_domicilio.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Instituciones */}
            <TabsContent value="instituciones" className="space-y-6 mt-4">
              {/* Instituciones Privadas */}
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.instituciones_privadas.nombre}</h3>
                <div className="grid gap-3 mb-6">
                  {Object.entries(areas.instituciones_privadas.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>

                {areas.instituciones_privadas.gestion_servicios && (
                  <>
                    <h4 className="font-semibold mb-3">Gestión de Servicios</h4>
                    <div className="grid gap-3">
                      {Object.entries(areas.instituciones_privadas.gestion_servicios).map(([key, actividad]) => (
                        <ActividadItem key={key} {...actividad} />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <Separator />

              {/* Empresas Industriales */}
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.empresas_industriales.nombre}</h3>
                <div className="grid gap-3">
                  {Object.entries(areas.empresas_industriales.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>
              </div>

              <Separator />

              {/* Organismos Públicos */}
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.organismos_publicos.nombre}</h3>
                <div className="grid gap-3 mb-4">
                  {Object.entries(areas.organismos_publicos.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>

                {areas.organismos_publicos.incrementos_antiguedad && (
                  <Card className="bg-muted/50">
                    <CardHeader>
                      <CardTitle className="text-sm">Incrementos por Antigüedad</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {Object.entries(areas.organismos_publicos.incrementos_antiguedad).map(([periodo, incremento]) => (
                        <div key={periodo} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{periodo.replace(/_/g, ' ')}</span>
                          <span className="font-medium">{incremento}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </div>

              <Separator />

              {/* Instituciones Salud Privadas */}
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.instituciones_salud_privadas.nombre}</h3>

                {areas.instituciones_salud_privadas.subsecciones && Object.entries(areas.instituciones_salud_privadas.subsecciones).map(([subsecKey, subsec]) => (
                  <div key={subsecKey} className="mb-6">
                    <h4 className="font-semibold mb-3">{subsec.nombre}</h4>
                    <div className="grid gap-3 mb-3">
                      {Object.entries(subsec.actividades).map(([key, actividad]) => (
                        <ActividadItem key={key} {...actividad} />
                      ))}
                    </div>
                    {subsec.notas && subsec.notas.length > 0 && (
                      <div className="bg-muted/50 p-3 rounded text-sm">
                        <p className="font-semibold mb-2">Notas:</p>
                        <ul className="space-y-1">
                          {subsec.notas.map((nota, idx) => (
                            <li key={idx} className="text-muted-foreground">• {nota}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Docencia */}
            <TabsContent value="docencia" className="space-y-4 mt-4">
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.docencia.nombre}</h3>
                <div className="grid gap-3">
                  {Object.entries(areas.docencia.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Investigación */}
            <TabsContent value="investigacion" className="space-y-4 mt-4">
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.investigacion.nombre}</h3>
                <div className="grid gap-3 mb-4">
                  {Object.entries(areas.investigacion.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>

                {areas.investigacion.incrementos && (
                  <Card className="bg-muted/50">
                    <CardHeader>
                      <CardTitle className="text-sm">Incrementos Adicionales</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {Object.entries(areas.investigacion.incrementos).map(([tipo, incremento]) => (
                        <div key={tipo} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{tipo.replace(/_/g, ' ')}</span>
                          <span className="font-medium">{incremento}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* Dirección Técnica de Alimentos */}
            <TabsContent value="alimentos" className="space-y-6 mt-4">
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.direccion_tecnica_alimentos.nombre}</h3>

                {areas.direccion_tecnica_alimentos.subsecciones && Object.entries(areas.direccion_tecnica_alimentos.subsecciones).map(([subsecKey, subsec]) => (
                  <div key={subsecKey} className="mb-6">
                    <h4 className="font-semibold mb-3">{subsec.nombre}</h4>
                    <div className="grid gap-3">
                      {Object.entries(subsec.actividades).map(([key, actividad]) => (
                        <ActividadItem key={key} {...actividad} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Otros (Peritajes, Encuestas, Comunicación) */}
            <TabsContent value="otros" className="space-y-6 mt-4">
              {/* Peritajes */}
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.peritajes.nombre}</h3>
                <div className="grid gap-3">
                  {Object.entries(areas.peritajes.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>
              </div>

              <Separator />

              {/* Encuestas Alimentarias */}
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.encuestas_alimentarias.nombre}</h3>
                <div className="grid gap-3 mb-3">
                  {Object.entries(areas.encuestas_alimentarias.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>
                {areas.encuestas_alimentarias.notas && areas.encuestas_alimentarias.notas.length > 0 && (
                  <div className="bg-muted/50 p-3 rounded text-sm">
                    <p className="font-semibold mb-2">Notas:</p>
                    <ul className="space-y-1">
                      {areas.encuestas_alimentarias.notas.map((nota, idx) => (
                        <li key={idx} className="text-muted-foreground">• {nota}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <Separator />

              {/* Comunicación */}
              <div>
                <h3 className="font-semibold text-lg mb-4">{areas.comunicacion.nombre}</h3>
                <div className="grid gap-3">
                  {Object.entries(areas.comunicacion.actividades).map(([key, actividad]) => (
                    <ActividadItem key={key} {...actividad} />
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Fuentes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Fuentes de Información</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {metadata.fuentes.map((fuente, idx) => (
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
          <p className="text-xs text-muted-foreground mt-4">
            Última extracción: {new Date(metadata.fecha_extraccion).toLocaleDateString('es-AR')}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
