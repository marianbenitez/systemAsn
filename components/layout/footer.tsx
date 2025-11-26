import Link from "next/link"
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Asociación Sanjuanina de Nutrición</h3>
            <p className="text-sm text-muted-foreground">
              Comprometidos con la salud y el desarrollo profesional de los licenciados en nutrición de San Juan.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/asociacionsanjuaninadenutricion"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/asociacionnutricionsj/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="mb-4 font-semibold">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary">Inicio</Link></li>
              <li><Link href="/conocenos" className="hover:text-primary">Conócenos</Link></li>
              <li><Link href="/asociate" className="hover:text-primary">Asóciate</Link></li>
              <li><Link href="/honorarios" className="hover:text-primary">Honorarios</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 font-semibold">Recursos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/beneficios" className="hover:text-primary">Beneficios</Link></li>
              <li><Link href="/noticias" className="hover:text-primary">Noticias</Link></li>
              <li><Link href="/contacto" className="hover:text-primary">Contacto</Link></li>
              <li><Link href="/login" className="hover:text-primary">Acceso Socios</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 font-semibold">Contacto</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>Rivadavia 816 oeste.<br />Capital, San Juan - Argentina</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a href="https://wa.me/5492644557387" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  +54 9 264 455-7387
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:asociacionsanjuaninadenutricion@hotmail.com" className="hover:text-primary">
                  asociacionsanjuaninadenutricion@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Asociación Sanjuanina de Nutrición. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
