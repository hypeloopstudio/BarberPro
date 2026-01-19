import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function Team() {
  const [barbers, setBarbers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBarbers()
  }, [])

  const fetchBarbers = async () => {
    try {
      const { data, error } = await supabase
        .from('barbers')
        .select('id, full_name, photo_url, specialty, bio')
        .eq('is_active', true)
        .order('full_name')

      if (error) throw error
      setBarbers(data || [])
    } catch (error) {
      console.error('Error obteniendo barberos:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section id="equipo" className="bg-[#121212] pb-32">
        <div className="layout-container max-w-[1000px] mx-auto px-4 sm:px-8 pt-24">
          <div className="text-center text-text-muted">Cargando equipo...</div>
        </div>
      </section>
    )
  }

  return (
    <section id="equipo" className="bg-[#121212] pb-32">
      {/* Headline & Separator */}
      <div className="layout-container max-w-[1200px] mx-auto px-4 sm:px-8 pb-12 pt-24">
        <div className="flex flex-col items-center text-center gap-4">
          <span className="w-px h-16 bg-gradient-to-b from-transparent via-primary to-transparent opacity-50 mb-4"></span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Nuestros Expertos</h2>
          <p className="text-text-muted max-w-lg mx-auto">Profesionales dedicados a la excelencia. Elige a tu especialista.</p>
        </div>
      </div>

      {/* Barber Grid */}
      <div className="layout-container max-w-[1000px] mx-auto px-4 sm:px-8">
        {barbers.length === 0 ? (
          <div className="text-center text-text-muted">No hay barberos disponibles en este momento.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {barbers.map((barber) => (
              <div
                key={barber.id}
                className="group bg-surface border border-[#2A2A2A] hover:border-primary/30 p-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 flex flex-col gap-4"
              >
                <div className="aspect-square w-full rounded-lg overflow-hidden relative bg-[#222]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 saturate-0 group-hover:saturate-100"
                    style={{
                      backgroundImage: barber.photo_url 
                        ? `url('${barber.photo_url}')`
                        : "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop')"
                    }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-white text-lg font-bold">{barber.full_name}</h3>
                    <span className="material-symbols-outlined text-primary text-xl opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">content_cut</span>
                  </div>
                  <p className="text-[#888] text-sm">{barber.specialty || 'Barbero Profesional'}</p>
                  {barber.bio && (
                    <p className="text-[#666] text-xs mt-2">{barber.bio}</p>
                  )}
                </div>
                <button className="mt-2 w-full py-3 rounded-lg bg-[#222] group-hover:bg-primary text-text-muted group-hover:text-white text-xs font-bold uppercase tracking-wider transition-all duration-300">
                  Reservar con {barber.full_name.split(' ')[0]}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
