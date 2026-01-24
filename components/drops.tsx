import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const drops = [
  {
    id: 1,
    name: "Air Jordan 1 Retro High",
    brand: "Nike",
    image: "/FIVE-ZERO/air-jordan-1-sneaker-product-shot.jpg",
    badge: "NUEVO",
    price: "$899.000",
  },
  {
    id: 2,
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    image: "/FIVE-ZERO/iphone-16-pro-max-product.jpg",
    badge: "HOT",
    price: "$7.499.000",
  },
  {
    id: 3,
    name: "Hoodie Box Logo",
    brand: "Supreme",
    image: "/FIVE-ZERO/supreme-hoodie-box-logo.jpg",
    badge: "LIMITED",
    price: "$549.000",
  },
  {
    id: 4,
    name: "AirPods Pro 2",
    brand: "Apple",
    image: "/FIVE-ZERO/airpods-pro-2-product.jpg",
    badge: "NUEVO",
    price: "$1.299.000",
  },
]

export function Drops() {
  return (
    <section id="drops" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <Badge className="mb-4 bg-primary text-primary-foreground font-bold">ESTA SEMANA</Badge>
            <h2 className="text-4xl md:text-6xl font-black text-balance">
              LOS DROPS <span className="text-primary">MÁS DUROS</span>
            </h2>
          </div>
          <Button variant="link" className="text-primary font-bold hidden md:flex">
            VER TODOS →
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {drops.map((drop) => (
            <div
              key={drop.id}
              className="group relative bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition-all duration-300"
            >
              <div className="aspect-square relative overflow-hidden bg-secondary">
                <img
                  src={drop.image || "/placeholder.svg"}
                  alt={drop.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground font-bold">
                  {drop.badge}
                </Badge>
              </div>
              <div className="p-4">
                <p className="text-xs text-muted-foreground font-semibold uppercase mb-1">{drop.brand}</p>
                <h3 className="text-lg font-bold mb-2 text-balance">{drop.name}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-black text-primary">{drop.price}</p>
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                    COMPRAR
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
