import { MapPin, Clock, Phone } from "lucide-react"

export function ZipaExperience() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-balance">
              LA EXPERIENCIA <span className="text-primary">ZIPA</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              No somos una tienda fantasma de Instagram. Tenemos una tienda física real en el corazón de Zipaquirá donde
              puedes ver, tocar y probar todo antes de comprar. Somos locales. Somos reales. Somos FIVE ZERO.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Ubicación</h3>
                  <p className="text-muted-foreground">Calle 5 #3-45, Centro Comercial Zipa Plaza, Zipaquirá</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Horario</h3>
                  <p className="text-muted-foreground">
                    Lun - Sáb: 10:00 AM - 8:00 PM
                    <br />
                    Dom: 11:00 AM - 6:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Contacto</h3>
                  <p className="text-muted-foreground">
                    WhatsApp: +57 310 555 5050
                    <br />
                    Instagram: @fivezero.co
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-[400px] lg:h-[600px] rounded-lg overflow-hidden">
            <img
              src="/FIVE-ZERO/placeholder.svg?height=800&width=800"
              alt="FIVE ZERO Store"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-white text-lg font-bold">Nuestra tienda en Zipaquirá</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
