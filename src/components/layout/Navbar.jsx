import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function Navbar({ onRegisterClick, onLoginClick }) {
  const { user, signOut } = useAuth()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#121212]/80 backdrop-blur-md' : 'bg-transparent'
    } border-b border-[#333333]`}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="size-10 rounded-full border border-primary/40 bg-surface flex items-center justify-center">
              <span className="font-serif text-primary font-bold text-xl tracking-tighter">BP</span>
            </div>
            <span className="hidden sm:block text-white font-bold tracking-tight text-lg ml-2">BarberPro</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">Inicio</a>
            <a href="#servicios" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">Servicios</a>
            <a href="#equipo" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">Equipo</a>
            <a href="#contacto" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">Contacto</a>
          </div>

          {/* CTA / Auth */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <button
                  onClick={signOut}
                  className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
                >
                  Cerrar Sesión
                </button>
                <button className="bg-primary hover:bg-[#b06d29] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase px-6 py-2.5 rounded-lg transition-all duration-300 shadow-lg shadow-primary/10">
                  Mis Citas
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onLoginClick}
                  className="hidden sm:block text-sm font-medium text-text-muted hover:text-primary transition-colors"
                >
                  Iniciar Sesión
                </button>
                <button
                  onClick={onRegisterClick}
                  className="bg-primary hover:bg-[#b06d29] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase px-6 py-2.5 rounded-lg transition-all duration-300 shadow-lg shadow-primary/10"
                >
                  Reservar
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
