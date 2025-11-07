import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold">System ASN</h3>
            <p className="text-sm text-muted-foreground">
              Sistema de gestión con autenticación y dashboard.
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Enlaces</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground">Inicio</Link></li>
              <li><Link href="/conocenos" className="hover:text-foreground">Conócenos</Link></li>
              <li><Link href="/asociate" className="hover:text-foreground">Asóciate</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Información</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/beneficios" className="hover:text-foreground">Beneficios</Link></li>
              <li><Link href="/noticias" className="hover:text-foreground">Noticias</Link></li>
              <li><Link href="/contacto" className="hover:text-foreground">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Contacto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Email: info@systemasn.com</li>
              <li>Teléfono: +1 234 567 890</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} System ASN. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
