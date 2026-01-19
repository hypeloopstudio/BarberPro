import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../lib/supabaseClient'

export default function Booking({ onLoginRequired }) {
  const { user } = useAuth()
  const [selectedService, setSelectedService] = useState(null)
  const [selectedBarber, setSelectedBarber] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [services, setServices] = useState([])
  const [barbers, setBarbers] = useState([])
  const [currentStep, setCurrentStep] = useState(1)
  const [availableSlots, setAvailableSlots] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      fetchData()
    }
  }, [user])

  const fetchData = async () => {
    // Fetch services
    const { data: servicesData } = await supabase
      .from('services')
      .select('id, name, price, duration_minutes, barber_id, barbers(full_name)')
      .order('name')

    // Fetch barbers
    const { data: barbersData } = await supabase
      .from('barbers')
      .select('id, full_name, photo_url, specialty')
      .eq('is_active', true)
      .order('full_name')

    setServices(servicesData || [])
    setBarbers(barbersData || [])
  }

  const handleServiceSelect = (service) => {
    setSelectedService(service)
    setSelectedBarber(barbers.find(b => b.id === service.barber_id))
    setCurrentStep(2)
  }

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    // Generate time slots (simplified - would need real availability check)
    generateTimeSlots(date)
  }

  const generateTimeSlots = (date) => {
    // Simplified time slot generation
    const slots = []
    const startHour = 10
    const endHour = 18
    
    for (let hour = startHour; hour < endHour; hour++) {
      slots.push(`${hour}:00`)
      if (hour < endHour - 1) {
        slots.push(`${hour}:30`)
      }
    }
    
    setAvailableSlots(slots)
  }

  const handleConfirm = async () => {
    if (!user) {
      onLoginRequired()
      return
    }

    if (!selectedService || !selectedDate || !selectedTime) {
      alert('Por favor completa todos los campos')
      return
    }

    setLoading(true)

    try {
      // Combine date and time
      const dateTime = new Date(`${selectedDate}T${selectedTime}:00`)

      // Check availability
      const { data: isAvailable } = await supabase.rpc('check_barber_availability', {
        p_barber_id: selectedBarber.id,
        p_date_time: dateTime.toISOString(),
        p_duration_minutes: selectedService.duration_minutes
      })

      if (!isAvailable) {
        alert('El horario seleccionado no está disponible')
        setLoading(false)
        return
      }

      // Create appointment
      const { data, error } = await supabase
        .from('appointments')
        .insert({
          client_id: user.id,
          barber_id: selectedBarber.id,
          service_id: selectedService.id,
          start_time: dateTime.toISOString(),
          status: 'pending'
        })
        .select()
        .single()

      if (error) throw error

      alert('¡Cita reservada exitosamente!')
      // Reset form
      setSelectedService(null)
      setSelectedBarber(null)
      setSelectedDate(null)
      setSelectedTime(null)
      setCurrentStep(1)
    } catch (error) {
      console.error('Error creando cita:', error)
      alert('Error al crear la cita: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <section className="layout-container max-w-[1200px] mx-auto px-4 sm:px-8 py-24 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Reserva tu Cita</h2>
        <p className="text-text-muted mb-8">Inicia sesión o regístrate para agendar una cita</p>
        <button
          onClick={onLoginRequired}
          className="bg-primary hover:bg-[#b06d29] text-white px-8 py-3 rounded-lg font-bold uppercase transition-all duration-300"
        >
          Iniciar Sesión
        </button>
      </section>
    )
  }

  // Group services by barber for better UX
  const servicesByBarber = services.reduce((acc, service) => {
    const barberId = service.barber_id
    if (!acc[barberId]) {
      acc[barberId] = {
        barber: service.barbers,
        services: []
      }
    }
    acc[barberId].services.push(service)
    return acc
  }, {})

  return (
    <section className="layout-container max-w-[1200px] mx-auto px-4 sm:px-8 py-24">
      <div className="mb-12">
        <div className="flex flex-col gap-2 mb-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Reserva tu Cita</h2>
          <p className="text-text-muted text-lg font-light">Grooming de precisión adaptado a tu estilo.</p>
        </div>
        
        {/* Stepper */}
        <div className="flex items-center gap-4 text-sm font-medium border-b border-surface-border pb-4">
          <div className={`flex items-center gap-2 ${currentStep >= 1 ? 'text-primary' : 'text-text-muted'}`}>
            <span className={`flex items-center justify-center size-6 rounded-full ${
              currentStep >= 1 ? 'bg-primary text-white' : 'border border-surface-border text-xs'
            } text-xs`}>1</span>
            <span>Servicio</span>
          </div>
          <span className="text-surface-border">/</span>
          <div className={`flex items-center gap-2 ${currentStep >= 2 ? 'text-primary' : 'text-text-muted'}`}>
            <span className={`flex items-center justify-center size-6 rounded-full ${
              currentStep >= 2 ? 'bg-primary text-white' : 'border border-surface-border text-xs'
            } text-xs`}>2</span>
            <span>Fecha & Hora</span>
          </div>
          <span className="text-surface-border">/</span>
          <div className={currentStep >= 3 ? 'text-primary' : 'text-text-muted/50'}>Confirmación</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          {/* Step 1: Service Selection */}
          {currentStep === 1 && (
            <section>
              <div className="flex justify-between items-end mb-6">
                <h3 className="text-xl font-semibold text-white">Servicios Disponibles</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(servicesByBarber).map(([barberId, group]) => (
                  group.services.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => handleServiceSelect(service)}
                      className={`group bg-surface-dark border ${
                        selectedService?.id === service.id 
                          ? 'border-primary rounded-xl' 
                          : 'border-surface-border hover:border-primary/50 rounded-xl'
                      } p-6 transition-all duration-300 cursor-pointer ${
                        selectedService?.id === service.id ? 'shadow-glow' : 'hover:shadow-lg'
                      }`}
                    >
                      {selectedService?.id === service.id && (
                        <div className="absolute top-4 right-4 text-primary">
                          <span className="material-symbols-outlined fill-current">check_circle</span>
                        </div>
                      )}
                      <div className="flex flex-col h-full justify-between gap-4">
                        <div>
                          <h4 className="text-lg font-bold text-white mb-1">{service.name}</h4>
                          <p className="text-text-muted text-sm">Con {service.barbers?.full_name || 'Barbero'}</p>
                        </div>
                        <div className="flex items-center justify-between mt-2 pt-4 border-t border-surface-border/50">
                          <div className="flex items-center gap-2 text-xs font-medium text-text-muted uppercase tracking-wide">
                            <span className="material-symbols-outlined text-base">schedule</span>
                            {service.duration_minutes} Min
                          </div>
                          <span className="text-xl font-bold text-white">${service.price}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ))}
              </div>
            </section>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && selectedService && (
            <section>
              <div className="flex justify-between items-end mb-6">
                <h3 className="text-xl font-semibold text-white">Fecha & Hora</h3>
              </div>
              <div className="flex flex-col md:flex-row gap-6">
                {/* Calendar Placeholder - Simplified */}
                <div className="flex-1 bg-surface-dark border border-surface-border rounded-xl p-6">
                  <div className="text-center font-bold text-white mb-4">
                    {new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                  </div>
                  <div className="grid grid-cols-7 gap-y-2 text-center text-sm">
                    {['D', 'L', 'M', 'X', 'J', 'V', 'S'].map((day) => (
                      <div key={day} className="text-text-muted text-xs font-medium py-2">{day}</div>
                    ))}
                    {(() => {
                      const today = new Date()
                      const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1)
                      const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0)
                      const startDate = new Date(firstDayOfMonth)
                      startDate.setDate(startDate.getDate() - startDate.getDay())
                      
                      const dates = []
                      const currentDate = new Date(startDate)
                      for (let i = 0; i < 35; i++) {
                        dates.push(new Date(currentDate))
                        currentDate.setDate(currentDate.getDate() + 1)
                      }
                      
                      return dates.map((date, i) => {
                        const dateStr = date.toISOString().split('T')[0]
                        const isToday = dateStr === today.toISOString().split('T')[0]
                        const isSelected = selectedDate === dateStr
                        const isCurrentMonth = date.getMonth() === today.getMonth()
                        
                        return (
                          <button
                            key={i}
                            onClick={() => isCurrentMonth && date >= today ? handleDateSelect(dateStr) : null}
                            disabled={!isCurrentMonth || date < today}
                            className={`py-2 rounded-full transition-colors ${
                              isSelected
                                ? 'bg-primary text-white font-bold shadow-lg shadow-primary/20'
                                : isToday
                                ? 'text-white hover:bg-surface-border/30'
                                : isCurrentMonth && date >= today
                                ? 'text-text-muted hover:text-white'
                                : 'text-text-muted/30 cursor-not-allowed'
                            }`}
                          >
                            {date.getDate()}
                          </button>
                        )
                      })
                    })()}
                  </div>
                </div>

                {/* Time Slots */}
                {selectedDate && (
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-text-muted mb-4 uppercase tracking-wide">Horarios Disponibles</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedTime(slot)}
                          className={`border rounded-lg py-2 text-sm font-medium transition-colors ${
                            selectedTime === slot
                              ? 'bg-primary border-primary text-white shadow-md'
                              : 'border-surface-border bg-transparent hover:border-primary/50 text-white'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    {selectedTime && (
                      <button
                        onClick={handleConfirm}
                        disabled={loading}
                        className="mt-6 w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        <span>{loading ? 'Reservando...' : 'Confirmar Reserva'}</span>
                        <span className="material-symbols-outlined">arrow_forward</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Summary */}
        {selectedService && (
          <div className="lg:col-span-4 relative">
            <div className="sticky top-28 space-y-4">
              <div className="bg-surface-dark border border-surface-border rounded-xl p-6 shadow-2xl">
                <h3 className="text-lg font-serif italic text-primary mb-6 border-b border-surface-border pb-4">Resumen de Reserva</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-lg bg-surface-border/30 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-2xl">content_cut</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-white text-sm">{selectedService.name}</h4>
                      {selectedDate && (
                        <>
                          <p className="text-xs text-text-muted mt-1">
                            {new Date(selectedDate).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
                          </p>
                          {selectedTime && <p className="text-xs text-text-muted">{selectedTime}</p>}
                        </>
                      )}
                    </div>
                    <div className="text-white font-bold text-sm">${selectedService.price}</div>
                  </div>
                </div>
                <div className="mt-8 pt-4 border-t border-surface-border space-y-2">
                  <div className="flex justify-between text-sm text-text-muted">
                    <span>Subtotal</span>
                    <span>${selectedService.price}.00</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-white pt-2">
                    <span>Total</span>
                    <span>${selectedService.price}.00</span>
                  </div>
                </div>
              </div>
              {selectedService && !selectedTime && (
                <p className="text-center text-xs text-text-muted">
                  Cancela hasta 24h antes de la cita.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
