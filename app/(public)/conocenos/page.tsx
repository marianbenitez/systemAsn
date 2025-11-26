import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Heart, Award, Users } from "lucide-react"

export default function ConocenosPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-4xl font-bold text-center">Sobre la ASN</h1>
        <p className="mb-12 text-lg text-muted-foreground text-center max-w-2xl mx-auto">
          La Asociación Sanjuanina de Nutrición es la entidad que nuclea a los profesionales de la nutrición en la provincia de San Juan.
        </p>

        <div className="mb-12 space-y-8">
          <section className="prose dark:prose-invert max-w-none">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <Users className="h-6 w-6 text-primary" />
              Quiénes Somos
            </h2>
            <p className="text-lg leading-relaxed">
              Los Licenciados en Nutrición somos un eslabón fundamental en la formulación, organización, ejecución, supervisión y evaluación de planes y programas de nutrición y alimentación en los distintos niveles.
            </p>
            <p className="text-lg leading-relaxed mt-4">
              Es por ello, que estamos dispuestos a ofrecer todo nuestro conocimiento, capacidad profesional y ética en pos de una mejora de la situación alimentaria nutricional que nos toca atravesar en estos tiempos.
            </p>
          </section>

          <div className="grid gap-6 md:grid-cols-2 mt-8">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <Target className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Nuestra Misión</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  La ASN aspira a alcanzar la representación plena de sus asociados y la protección tanto de los intereses individuales de los miembros cuanto los intereses societarios, en beneficio de la profesión, de ellos mismos y de la población en general.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Award className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Compromiso Profesional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Promovemos la capacitación continua, la ética profesional y el desarrollo científico de nuestros socios, garantizando un ejercicio de la nutrición responsable y de calidad para la comunidad sanjuanina.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
