import { RegistrationTimeline } from "@/components/public/registration-timeline"

export default function AsociatePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">Asóciate a la ASN</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Los Licenciados en Nutrición somos un eslabón fundamental en la salud pública. 
            Únete a nosotros para fortalecer nuestra profesión y acceder a beneficios exclusivos.
          </p>
        </div>

        <RegistrationTimeline />
        
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>¿Tienes dudas sobre el proceso?</p>
          <a href="/contacto" className="text-primary hover:underline">Contáctanos</a>
        </div>
      </div>
    </div>
  )
}
