import { Shield, Truck, Store, CreditCard } from "lucide-react"

const trustFeatures = [
  {
    icon: Shield,
    title: "100% Original",
    description: "Garantizado o te devolvemos tu dinero",
  },
  {
    icon: Truck,
    title: "Envíos Nacionales",
    description: "Despachos en menos de 24 horas",
  },
  {
    icon: Store,
    title: "Tienda Física",
    description: "Visítanos en Zipaquirá",
  },
  {
    icon: CreditCard,
    title: "Pago Seguro",
    description: "PSE, Tarjetas, Nequi y Daviplata",
  },
]

export function Trust() {
  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-background border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground text-balance">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
