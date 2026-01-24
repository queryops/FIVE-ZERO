export function Categories() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-black mb-12 text-center text-balance">
          ENCUENTRA TU <span className="text-primary">FLOW</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sneakers Lab */}
          <a href="#sneakers" className="group relative h-[400px] md:h-[500px] rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
            <img
              src="/FIVE-ZERO/nike-jordan-sneakers-collection-display.jpg"
              alt="Sneakers Lab"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
              <h3 className="text-4xl font-black text-white mb-2">SNEAKERS LAB</h3>
              <p className="text-white/80 text-sm mb-4">Los drops más hot de Nike, Jordan y más</p>
              <div className="inline-block px-6 py-2 bg-primary text-primary-foreground font-bold rounded group-hover:bg-white group-hover:text-black transition-colors">
                EXPLORAR →
              </div>
            </div>
          </a>

          {/* Streetwear */}
          <a href="#streetwear" className="group relative h-[400px] md:h-[500px] rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
            <img
              src="/FIVE-ZERO/streetwear-clothing-supreme-stussy-urban.jpg"
              alt="Streetwear"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
              <h3 className="text-4xl font-black text-white mb-2">STREETWEAR</h3>
              <p className="text-white/80 text-sm mb-4">Supreme, Stussy y marcas exclusivas</p>
              <div className="inline-block px-6 py-2 bg-primary text-primary-foreground font-bold rounded group-hover:bg-white group-hover:text-black transition-colors">
                EXPLORAR →
              </div>
            </div>
          </a>

          {/* Apple Zone */}
          <a href="#apple" className="group relative h-[400px] md:h-[500px] rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
            <img
              src="/FIVE-ZERO/apple-iphone-airpods-watch-technology.jpg"
              alt="Apple Zone"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
              <h3 className="text-4xl font-black text-white mb-2">APPLE ZONE</h3>
              <p className="text-white/80 text-sm mb-4">iPhone, AirPods, Watch y el ecosistema completo</p>
              <div className="inline-block px-6 py-2 bg-primary text-primary-foreground font-bold rounded group-hover:bg-white group-hover:text-black transition-colors">
                EXPLORAR →
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
