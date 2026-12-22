import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Announcements } from './components/Announcements'
import { Founders } from './components/Founders'
import { UpcomingRides } from './components/UpcomingRides'
import { CodeOfTheRoad } from './components/CodeOfTheRoad'
import { ArchiveGallery } from './components/ArchiveGallery'
import { FaqAndFooter } from './components/FaqAndFooter'
import { RegistrationDrawer } from './components/RegistrationDrawer'
import { UPCOMING_RIDES } from './data/siteConfig'
import { fetchUpcomingRides } from './lib/supabase'
import type { Ride } from './types'

export function App() {
  const [rides, setRides] = useState<Ride[]>(UPCOMING_RIDES)
  const [dataMode, setDataMode] = useState<'supabase' | 'demo'>('demo')

  const [selectedRide, setSelectedRide] = useState<Ride | null>(null)
  const [drawerMode, setDrawerMode] = useState<'register' | 'waitlist'>('register')

  useEffect(() => {
    let mounted = true
    fetchUpcomingRides().then(({ rides: loadedRides, mode }) => {
      if (!mounted) return
      setRides(loadedRides)
      setDataMode(mode)
    })
    return () => {
      mounted = false
    }
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSelectRide = (ride: Ride, mode: 'register' | 'waitlist') => {
    setDrawerMode(mode)
    setSelectedRide(ride)
  }

  const handleJoinRideCta = () => {
    const firstOpen = rides.find(
      (r) => r.status !== 'WAITLIST' && r.status !== 'CLOSED' && r.slotsRemaining > 0
    )
    if (firstOpen) {
      scrollToSection('rides')
      setTimeout(() => {
        setDrawerMode('register')
        setSelectedRide(firstOpen)
      }, 350)
    } else {
      scrollToSection('rides')
    }
  }

  const handleRegistrationComplete = (rideId: string) => {
    setRides((prev) =>
      prev.map((ride) => {
        if (ride.id !== rideId) return ride
        const nextRemaining = Math.max(0, ride.slotsRemaining - 1)
        return {
          ...ride,
          slotsRemaining: nextRemaining,
          status: nextRemaining === 0 ? 'WAITLIST' : ride.status,
        }
      })
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#111111] text-[#F4F3EF]">
        <Navbar onJoinRideClick={handleJoinRideCta} />

        <main>
          <Hero onScrollTo={scrollToSection} />
          <Announcements />
          <Founders />
          <UpcomingRides
            rides={rides}
            dataMode={dataMode}
            onSelectRide={handleSelectRide}
          />
          <CodeOfTheRoad />
          <ArchiveGallery />
          <FaqAndFooter
            onScrollTo={scrollToSection}
            onJoinRideClick={handleJoinRideCta}
          />
        </main>

        <RegistrationDrawer
          ride={selectedRide}
          mode={drawerMode}
          onClose={() => setSelectedRide(null)}
          onRegistrationComplete={handleRegistrationComplete}
        />
      </div>
    </MotionConfig>
  )
}

export default App
