import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle2 } from "lucide-react"

export default function AsociatePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">Asóciate</h1>
          <p className="text-lg text-muted-foreground">
            Únete a nuestra comunidad y comienza a disfrutar de todos los beneficios
          </p>
        </div>

        <Tabs defaultValue="registro" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="registro">Formulario de Registro</TabsTrigger>
            <TabsTrigger value="honorarios">Honorarios Mínimos</TabsTrigger>
          </TabsList>

          <TabsContent value="registro" className="mt-6">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <h2 className="mb-6 text-2xl font-semibold">¿Qué obtienes al asociarte?</h2>
                <div className="space-y-4">
                  {[
                    "Acceso completo al dashboard de gestión",
                    "Herramientas de colaboración en tiempo real",
                    "Soporte prioritario 24/7",
                    "Capacitaciones y recursos exclusivos",
                    "Networking con otros miembros",
                    "Descuentos en eventos y servicios",
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                      <p className="text-muted-foreground">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Formulario de Registro</CardTitle>
                  <CardDescription>
                    Completa tus datos para iniciar el proceso de asociación
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nombre Completo</Label>
                      <Input id="name" placeholder="Tu nombre completo" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="tu@email.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Teléfono</Label>
                      <Input id="phone" type="tel" placeholder="+1 234 567 890" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="organization">Organización (opcional)</Label>
                      <Input id="organization" placeholder="Nombre de tu organización" />
                    </div>
                    <Button type="submit" className="w-full">
                      Enviar Solicitud
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="honorarios" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Honorarios Mínimos Profesionales</CardTitle>
                <CardDescription>
                  Tabla de honorarios mínimos sugeridos para profesionales asociados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-4 text-lg font-semibold">Servicios Profesionales</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">Consultoría por hora</span>
                        <span className="font-medium">$150 - $250</span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">Proyecto pequeño</span>
                        <span className="font-medium">$2,000 - $5,000</span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">Proyecto mediano</span>
                        <span className="font-medium">$5,000 - $15,000</span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">Proyecto grande</span>
                        <span className="font-medium">$15,000+</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-4 text-lg font-semibold">Servicios Especializados</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">Auditoría profesional</span>
                        <span className="font-medium">$3,000 - $8,000</span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">Capacitación corporativa</span>
                        <span className="font-medium">$500 - $1,500/día</span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">Asesoría estratégica</span>
                        <span className="font-medium">$200 - $400/hora</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-sm text-muted-foreground">
                      <strong>Nota:</strong> Estos honorarios son referenciales y pueden variar según la
                      complejidad del proyecto, experiencia del profesional y condiciones del mercado.
                      Se recomienda a los asociados no cotizar por debajo de estos valores para mantener
                      la calidad y prestigio de la profesión.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
