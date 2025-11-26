import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, FileText, Users, Calendar } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-20 md:py-32 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-800 opacity-90" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
              Asociación Sanjuanina de Nutrición
            </h1>
            <p className="mb-8 text-lg text-slate-300 md:text-xl">
              Comprometidos con la excelencia profesional y la salud nutricional de nuestra comunidad.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/asociate">
                <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">
                  Asóciate Ahora
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/honorarios">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-slate-900">
                  Ver Honorarios
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access / Services */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <FileText className="mb-4 h-10 w-10 text-primary" />
                <CardTitle>Honorarios Mínimos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-muted-foreground">
                  Consulta la tabla actualizada de honorarios mínimos éticos sugeridos para el ejercicio profesional.
                </p>
                <Link href="/honorarios" className="text-primary font-medium hover:underline inline-flex items-center">
                  Ver Honorarios <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="mb-4 h-10 w-10 text-primary" />
                <CardTitle>Padrón de Profesionales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-muted-foreground">
                  Accede al listado de nutricionistas habilitados y prestadores autorizados.
                </p>
                <Link href="/conocenos" className="text-primary font-medium hover:underline inline-flex items-center">
                  Buscar Profesional <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calendar className="mb-4 h-10 w-10 text-primary" />
                <CardTitle>Eventos y Cursos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-muted-foreground">
                  Mantente actualizado con nuestras capacitaciones, cursos y eventos exclusivos para socios.
                </p>
                <Link href="/noticias" className="text-primary font-medium hover:underline inline-flex items-center">
                  Ver Agenda <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Novedades Preview */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Últimas Novedades</h2>
            <p className="text-muted-foreground">Mantente informado con las últimas noticias de la ASN</p>
          </div>
          <Link href="/noticias">
            <Button variant="ghost">Ver todas</Button>
          </Link>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Placeholder News Items */}
          {[1, 2, 3].map((i) => (
            <Card key={i} className="overflow-hidden">
              <div className="h-48 bg-muted animate-pulse" />
              <CardContent className="p-6">
                <div className="text-sm text-muted-foreground mb-2">20 Nov, 2023</div>
                <h3 className="font-semibold text-xl mb-2">Actualización de Honorarios</h3>
                <p className="text-muted-foreground line-clamp-3">
                  Se ha actualizado la tabla de honorarios mínimos éticos para el próximo período. Consulta los nuevos valores...
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
