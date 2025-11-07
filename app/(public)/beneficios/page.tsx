import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Zap,
  Users,
  BookOpen,
  HeadphonesIcon,
  Gift,
  TrendingUp,
  Award,
  Calendar
} from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Dashboard Completo",
    description: "Accede a un panel de control intuitivo con todas las herramientas que necesitas para gestionar tu organización de manera eficiente."
  },
  {
    icon: Users,
    title: "Networking",
    description: "Conecta con otros miembros, comparte experiencias y crea alianzas estratégicas que impulsen tu crecimiento."
  },
  {
    icon: BookOpen,
    title: "Recursos Educativos",
    description: "Accede a una biblioteca completa de cursos, webinars y materiales educativos actualizados constantemente."
  },
  {
    icon: HeadphonesIcon,
    title: "Soporte Prioritario",
    description: "Disfruta de atención personalizada con nuestro equipo de soporte disponible 24/7 para ayudarte."
  },
  {
    icon: Gift,
    title: "Descuentos Exclusivos",
    description: "Aprovecha descuentos especiales en eventos, servicios y productos de nuestros partners."
  },
  {
    icon: TrendingUp,
    title: "Herramientas de Análisis",
    description: "Utiliza herramientas avanzadas de análisis y reportes para tomar decisiones informadas."
  },
  {
    icon: Award,
    title: "Certificaciones",
    description: "Obtén certificaciones reconocidas al completar nuestros programas de capacitación."
  },
  {
    icon: Calendar,
    title: "Eventos Exclusivos",
    description: "Acceso prioritario a conferencias, talleres y eventos exclusivos para miembros."
  }
]

export default function BeneficiosPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">Beneficios</h1>
          <p className="text-lg text-muted-foreground">
            Descubre todas las ventajas de ser miembro de System ASN
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card key={index}>
                <CardHeader>
                  <Icon className="mb-2 h-10 w-10 text-primary" />
                  <CardTitle>{benefit.title}</CardTitle>
                  <CardDescription>{benefit.description}</CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>

        <div className="mt-12">
          <Card className="border-primary">
            <CardContent className="p-8">
              <h2 className="mb-4 text-2xl font-bold">¿Listo para aprovechar estos beneficios?</h2>
              <p className="mb-4 text-muted-foreground">
                Únete hoy mismo y comienza a disfrutar de todas estas ventajas.
                El proceso de asociación es rápido y sencillo.
              </p>
              <a
                href="/asociate"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
              >
                Asóciate Ahora
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
