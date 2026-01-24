import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative w-full h-[85vh] md:h-[90vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/80 z-10" />
      <img src="/FIVE-ZERO/urban-streetwear-style-nike-jordans-modern-city.jpg" alt="Hero" className="absolute inset-0 w-full h-full object-cover" />

      {/* Content */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-none text-balance">
            EL FUTURO DE TU ESTILO ESTÁ EN ZIPAQUIRÁ
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl text-pretty leading-relaxed">
            Los últimos drops de Nike, streetwear exclusivo y tecnología Apple. 100% original. Sin vueltas. De la Sabana
            para todo el país.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="text-base font-bold h-12 px-8 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              VER LO NUEVO
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base font-bold h-12 px-8 border-white text-white hover:bg-white hover:text-black bg-transparent"
            >
              EXPLORAR TIENDA
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white text-xs font-semibold uppercase tracking-wider">Scroll</span>
        <div className="w-[2px] h-12 bg-primary" />
      </div>
    </section>
  )
}
