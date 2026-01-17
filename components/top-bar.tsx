import { Truck } from "lucide-react"

export function TopBar() {
  return (
    <div className="w-full bg-primary text-primary-foreground py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm md:text-base font-bold">
        <Truck className="h-4 w-4" />
        <span className="text-balance text-center">ENVÍOS SEGUROS A TODA COLOMBIA 🇨🇴 - PAGA CON PSE O TARJETA</span>
      </div>
    </div>
  )
}
