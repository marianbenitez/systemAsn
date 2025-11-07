import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Users, Shield, TrendingUp } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
            Bienvenido a System ASN
          </h1>
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            La plataforma integral para gestionar tu organización de manera
            eficiente y segura. Únete a nuestra comunidad y aprovecha todos
            los beneficios.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/asociate">
              <Button size="lg" className="w-full sm:w-auto">
                Asóciate Ahora
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/conocenos">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Conocer Más
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">¿Por qué elegirnos?</h2>
            <p className="text-muted-foreground">
              Descubre las ventajas de ser parte de nuestra comunidad
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Users className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Comunidad Activa</CardTitle>
                <CardDescription>
                  Conecta con miles de miembros que comparten tus intereses y objetivos
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Seguridad Garantizada</CardTitle>
                <CardDescription>
                  Tus datos están protegidos con los más altos estándares de seguridad
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Crecimiento Continuo</CardTitle>
                <CardDescription>
                  Accede a recursos y herramientas para impulsar tu desarrollo
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              ¿Listo para comenzar?
            </h2>
            <p className="mb-8 text-lg opacity-90">
              Únete hoy y descubre todos los beneficios que tenemos para ti
            </p>
            <Link href="/asociate">
              <Button size="lg" variant="secondary">
                Asóciate Gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
