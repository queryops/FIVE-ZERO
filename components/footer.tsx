import Image from "next/image"
import { Instagram, Facebook, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image src="/images/logo.jpg" alt="FIVE ZERO" width={40} height={40} className="h-10 w-10" />
              <span className="text-2xl font-black">FIVE ZERO</span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-sm text-pretty">
              El Hype de la Sabana, ahora en todo el país. Sneakers originales, streetwear exclusivo y tecnología Apple
              desde Zipaquirá.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Sneakers Lab
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Streetwear
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Apple Zone
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Últimos Drops
                </a>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Info</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Envíos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Devoluciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="border-t border-border pt-8 mb-8">
          <p className="text-sm text-muted-foreground mb-4 font-semibold">Métodos de Pago Seguros:</p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="px-4 py-2 bg-secondary rounded text-xs font-bold">VISA</div>
            <div className="px-4 py-2 bg-secondary rounded text-xs font-bold">MASTERCARD</div>
            <div className="px-4 py-2 bg-secondary rounded text-xs font-bold">PSE</div>
            <div className="px-4 py-2 bg-secondary rounded text-xs font-bold">NEQUI</div>
            <div className="px-4 py-2 bg-secondary rounded text-xs font-bold">DAVIPLATA</div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2026 FIVE ZERO. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">
              Términos y Condiciones
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Política de Privacidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
