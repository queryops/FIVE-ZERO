import { Hero } from "@/components/hero"
import { TopBar } from "@/components/top-bar"
import { Navigation } from "@/components/navigation"
import { Drops } from "@/components/drops"
import { Categories } from "@/components/categories"
import { Trust } from "@/components/trust"
import { FeaturedProducts } from "@/components/featured-products"
import { ZipaExperience } from "@/components/zipa-experience"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <TopBar />
      <Navigation />
      <Hero />
      <Drops />
      <Categories />
      <FeaturedProducts />
      <Trust />
      <ZipaExperience />
      <Footer />
    </main>
  )
}
