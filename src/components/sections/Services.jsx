import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function Services() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select(`
          id,
          name,
          price,
          duration_minutes,
          barber_id,
          barbers (
            id,
            full_name,
            photo_url
          )
        `)
        .order('name')

      if (error) throw error
      setServices(data || [])
    } catch (error) {
      console.error('Error obteniendo servicios:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section id="servicios" className="layout-container max-w-[1200px] mx-auto px-4 sm:px-8 py-24">
        <div className="text-center text-text-muted">Cargando servicios...</div>
      </section>
    )
  }

  return (
    <section id="servicios" className="layout-container max-w-[1200px] mx-auto px-4 sm:px-8 py-24">
      <div className="flex flex-col items-center text-center gap-4 mb-12">
        <span className="w-px h-16 bg-gradient-to-b from-transparent via-primary to-transparent opacity-50 mb-4"></span>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Nuestros Servicios</h2>
        <p className="text-text-muted max-w-lg mx-auto">Servicios premium diseñados para tu estilo único.</p>
      </div>

      {services.length === 0 ? (
        <div className="text-center text-text-muted">No hay servicios disponibles en este momento.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-surface border border-[#2A2A2A] hover:border-primary/30 p-6 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 flex flex-col gap-4"
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-white text-lg font-bold">{service.name}</h3>
                {service.barbers && (
                  <p className="text-[#888] text-sm">Con {service.barbers.full_name}</p>
                )}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-surface-border/50">
                <div className="flex items-center gap-2 text-xs font-medium text-text-muted uppercase tracking-wide">
                  <span className="material-symbols-outlined text-base">schedule</span>
                  {service.duration_minutes} Min
                </div>
                <span className="text-xl font-bold text-white">${service.price}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
