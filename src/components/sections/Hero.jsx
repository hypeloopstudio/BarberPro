export default function Hero({ onBookClick }) {
  return (
    <div id="inicio" className="layout-container max-w-[1200px] mx-auto px-4 sm:px-8 py-12 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col gap-8 text-center lg:text-left order-2 lg:order-1">
          <div className="flex flex-col gap-4">
            <span className="text-primary text-sm font-bold tracking-[0.2em] uppercase">Est. 2024 — Premium Cuts</span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[1.1] tracking-tighter">
              Corte y Estilo.<br/>
              <span className="text-[#444]">Sin Compromisos.</span>
            </h1>
            <p className="text-text-muted text-lg sm:text-xl font-light leading-relaxed max-w-2xl mx-auto lg:mx-0 opacity-80">
              La experiencia definitiva de barbería urbana. Donde la tradición se encuentra con el estilo moderno en un ambiente exclusivo.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <button
              onClick={onBookClick}
              className="bg-primary hover:bg-[#b06d29] hover:-translate-y-0.5 text-white h-14 px-8 rounded-lg text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
            >
              <span>Reservar Ahora</span>
              <span className="material-symbols-outlined text-lg">calendar_month</span>
            </button>
            <a
              href="#servicios"
              className="bg-transparent border border-[#333333] hover:border-primary text-text-muted hover:text-white h-14 px-8 rounded-lg text-sm font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>Ver Servicios</span>
            </a>
          </div>
          {/* Social Proof / Stats */}
          <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 opacity-60">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">star</span>
              <span className="text-sm font-medium">4.9/5 Rating</span>
            </div>
            <div className="w-px h-4 bg-[#333]"></div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">groups</span>
              <span className="text-sm font-medium">2k+ Clientes</span>
            </div>
          </div>
        </div>

        {/* Right Content (Video Placeholder) */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end relative">
          {/* Decorative Elements */}
          <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-20 pointer-events-none"></div>
          {/* Video Container */}
          <div className="relative w-full max-w-[360px] aspect-[9/16] bg-surface rounded-[2rem] border border-[#333333] shadow-2xl overflow-hidden group cursor-pointer">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=600&fit=crop')"
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-16 rounded-full bg-primary/90 backdrop-blur text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-4xl ml-1">play_arrow</span>
              </div>
            </div>
            {/* Video Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="size-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <span className="font-serif text-xs font-bold text-white">BP</span>
                </div>
                <span className="text-white text-sm font-medium">@barberpro</span>
              </div>
              <p className="text-white/90 text-sm font-light">Mira cómo transformamos tu estilo. #BarberLife</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
