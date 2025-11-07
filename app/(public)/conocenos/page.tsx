import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Heart, Award } from "lucide-react"

export default function ConocenosPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-4xl font-bold">Conócenos</h1>
        <p className="mb-12 text-lg text-muted-foreground">
          Descubre quiénes somos y qué nos impulsa cada día
        </p>

        <div className="mb-12 space-y-6">
          <section>
            <h2 className="mb-4 text-2xl font-semibold">Nuestra Historia</h2>
            <p className="text-muted-foreground">
              System ASN nació con la visión de crear una plataforma que simplifique
              la gestión organizacional y fomente la colaboración entre sus miembros.
              Desde nuestros inicios, hemos trabajado incansablemente para ofrecer
              herramientas de calidad que faciliten el trabajo diario.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">Nuestro Equipo</h2>
            <p className="text-muted-foreground">
              Contamos con un equipo multidisciplinario de profesionales
              comprometidos con la excelencia y la innovación. Cada miembro
              aporta su experiencia única para hacer de System ASN la mejor
              opción para nuestros usuarios.
            </p>
          </section>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Target className="mb-2 h-8 w-8 text-primary" />
              <CardTitle>Misión</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Proporcionar herramientas de gestión eficientes y accesibles
                para organizaciones de todos los tamaños.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Heart className="mb-2 h-8 w-8 text-primary" />
              <CardTitle>Valores</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Integridad, innovación, colaboración y compromiso con
                nuestros usuarios son los pilares de nuestro trabajo.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Award className="mb-2 h-8 w-8 text-primary" />
              <CardTitle>Visión</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Ser la plataforma líder en gestión organizacional,
                reconocida por su calidad y confiabilidad.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
