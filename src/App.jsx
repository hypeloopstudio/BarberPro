import { useState, useEffect } from 'react'
import { supabase } from './lib/supabaseClient'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import Services from './components/sections/Services'
import Team from './components/sections/Team'
import Booking from './components/sections/Booking'
import Footer from './components/layout/Footer'
import RegisterModal from './components/auth/RegisterModal'
import LoginModal from './components/auth/LoginModal'
import { AuthProvider } from './context/AuthContext'

function App() {
  const [showRegister, setShowRegister] = useState(false)
  const [showLogin, setShowLogin] = useState(false)

  return (
    <AuthProvider>
      <div className="min-h-screen bg-background-dark text-text-main font-display antialiased overflow-x-hidden selection:bg-primary selection:text-white">
        <Navbar 
          onRegisterClick={() => setShowRegister(true)}
          onLoginClick={() => setShowLogin(true)}
        />
        <main className="flex-grow pt-20">
          <Hero onBookClick={() => setShowRegister(true)} />
          <Services />
          <Team />
          <Booking onLoginRequired={() => setShowLogin(true)} />
        </main>
        <Footer />

        {showRegister && (
          <RegisterModal 
            onClose={() => setShowRegister(false)}
            onSuccess={() => {
              setShowRegister(false)
            }}
            onSwitchToLogin={() => {
              setShowRegister(false)
              setShowLogin(true)
            }}
          />
        )}

        {showLogin && (
          <LoginModal 
            onClose={() => setShowLogin(false)}
            onSuccess={() => {
              setShowLogin(false)
            }}
            onSwitchToRegister={() => {
              setShowLogin(false)
              setShowRegister(true)
            }}
          />
        )}
      </div>
    </AuthProvider>
  )
}

export default App
