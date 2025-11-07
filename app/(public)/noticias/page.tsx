import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays } from "lucide-react"

const noticias = [
  {
    id: 1,
    title: "Lanzamiento de nuevas funcionalidades en el Dashboard",
    description: "Hemos agregado nuevas herramientas de análisis y reportes personalizados para mejorar tu experiencia de gestión.",
    date: "2024-11-05",
    category: "Producto"
  },
  {
    id: 2,
    title: "Próximo Webinar: Estrategias de Gestión Efectiva",
    description: "Únete a nuestro próximo webinar gratuito donde expertos compartirán las mejores prácticas de gestión organizacional.",
    date: "2024-11-01",
    category: "Eventos"
  },
  {
    id: 3,
    title: "System ASN alcanza 10,000 miembros",
    description: "Celebramos este importante hito junto a nuestra creciente comunidad. Gracias a todos por confiar en nosotros.",
    date: "2024-10-28",
    category: "Empresa"
  },
  {
    id: 4,
    title: "Nueva alianza estratégica con partners internacionales",
    description: "Ampliamos nuestros beneficios para miembros mediante alianzas con organizaciones líderes a nivel mundial.",
    date: "2024-10-20",
    category: "Empresa"
  },
  {
    id: 5,
    title: "Actualización de Seguridad y Privacidad",
    description: "Implementamos nuevos protocolos de seguridad para garantizar la máxima protección de tus datos.",
    date: "2024-10-15",
    category: "Seguridad"
  },
  {
    id: 6,
    title: "Programa de Certificación 2024 ya disponible",
    description: "Inscríbete en nuestros cursos de certificación y mejora tus habilidades profesionales.",
    date: "2024-10-10",
    category: "Educación"
  }
]

export default function NoticiasPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <h1 className="mb-4 text-4xl font-bold">Noticias</h1>
          <p className="text-lg text-muted-foreground">
            Mantente al día con las últimas novedades y actualizaciones
          </p>
        </div>

        <div className="space-y-6">
          {noticias.map((noticia) => (
            <Card key={noticia.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge variant="secondary">{noticia.category}</Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <CalendarDays className="mr-1 h-4 w-4" />
                        {new Date(noticia.date).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                    <CardTitle className="text-xl">{noticia.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {noticia.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
