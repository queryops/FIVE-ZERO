import { Button } from "@/components/ui/button"

const products = [
  {
    id: 1,
    name: "Nike Dunk Low Panda",
    price: "$749.000",
    image: "/FIVE-ZERO/nike-dunk-low-panda-sneaker.jpg",
    category: "Sneakers",
  },
  {
    id: 2,
    name: "Stussy World Tour Tee",
    price: "$189.000",
    image: "/FIVE-ZERO/stussy-world-tour-tshirt.jpg",
    category: "Streetwear",
  },
  {
    id: 3,
    name: "Apple Watch Series 10",
    price: "$2.899.000",
    image: "/FIVE-ZERO/apple-watch-series-10-product.jpg",
    category: "Tech",
  },
  {
    id: 4,
    name: "Jordan 4 Military Black",
    price: "$1.099.000",
    image: "/FIVE-ZERO/air-jordan-4-military-black.jpg",
    category: "Sneakers",
  },
  {
    id: 5,
    name: "Cargo Pants Techwear",
    price: "$329.000",
    image: "/FIVE-ZERO/black-cargo-pants-techwear-urban.jpg",
    category: "Streetwear",
  },
  {
    id: 6,
    name: "iPad Air M2",
    price: "$3.499.000",
    image: "/FIVE-ZERO/ipad-air-m2-product.jpg",
    category: "Tech",
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-black mb-4 text-balance">
            PRODUCTOS <span className="text-primary">DESTACADOS</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Seleccionados por el equipo FIVE ZERO. Lo mejor del hype en un solo lugar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition-all duration-300"
            >
              <div className="aspect-square relative overflow-hidden bg-secondary">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-primary font-bold uppercase mb-2">{product.category}</p>
                <h3 className="text-lg font-bold mb-3 text-balance">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-black">{product.price}</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="font-bold hover:bg-primary hover:text-primary-foreground hover:border-primary bg-transparent"
                  >
                    VER
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
            VER TODO EL CATÁLOGO
          </Button>
        </div>
      </div>
    </section>
  )
}
