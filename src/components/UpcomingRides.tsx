import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Bell,
  Calendar,
  Cloud,
  MapPin,
  Navigation,
  Route,
  ShieldCheck,
  Users,
} from 'lucide-react'
import type { Ride } from '../types'

interface UpcomingRidesProps {
  rides: Ride[]
  dataMode: 'supabase' | 'demo'
  onSelectRide: (ride: Ride, mode: 'register' | 'waitlist') => void
}

export function UpcomingRides({ rides, dataMode, onSelectRide }: UpcomingRidesProps) {
  const [filter, setFilter] = useState<'ALL' | 'FREE' | 'PAID'>('ALL')

  const filtered =
    filter === 'ALL' ? rides : rides.filter((ride) => ride.rideType === filter)

  return (
    <section
      id="rides"
      className="bg-[#111111] py-20 lg:py-28 border-b border-[#333333]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#333333]">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="font-mono-label text-[11px] text-[#D1FF00]">
                03 // NEXT DEPLOYMENT
              </span>
              <span className="inline-flex items-center gap-1.5 border border-[#333333] bg-[#1A1A1A] px-2 py-0.5 font-mono-label text-[9px] text-[#9A9A95]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    dataMode === 'supabase' ? 'bg-[#D1FF00]' : 'bg-[#F4F3EF]/60'
                  }`}
                />
                {dataMode === 'supabase' ? 'SUPABASE LIVE' : 'PREVIEW FEED'}
              </span>
            </div>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.88] text-[#F4F3EF]">
              UPCOMING <span className="text-[#D1FF00]">RIDES</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#9A9A95]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D1FF00]" />
              WhatsApp Group unlocks only after verification
            </div>

            <div className="flex gap-2">
              {(['ALL', 'FREE', 'PAID'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-2 font-mono-label text-[10px] font-bold border transition-colors cursor-pointer ${
                    filter === tab
                      ? 'bg-[#D1FF00] text-[#111111] border-[#D1FF00]'
                      : 'bg-[#1A1A1A] text-[#9A9A95] border-[#333333] hover:text-[#F4F3EF] hover:border-[#F4F3EF]'
                  }`}
                >
                  {tab === 'ALL' ? 'All Rides' : tab === 'FREE' ? 'Free Ride' : 'Paid Stay'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Ride Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((ride, idx) => {
            const isWaitlist = ride.status === 'WAITLIST' || ride.status === 'CLOSED' || ride.slotsRemaining <= 0
            const fillPct = Math.round(
              ((ride.totalSlots - ride.slotsRemaining) / ride.totalSlots) * 100
            )

            return (
              <motion.article
                key={ride.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`group flex flex-col border bg-[#1A1A1A] transition-colors ${
                  isWaitlist
                    ? 'border-[#2A2A2A] hatch-dark'
                    : 'border-[#333333] hover:border-[#D1FF00]'
                }`}
              >
                {/* Top Media Banner */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#333333] bg-[#0B0B0B]">
                  <img
                    src={ride.image}
                    alt={`${ride.title} — ${ride.route}`}
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                      isWaitlist ? 'grayscale opacity-70' : ''
                    }`}
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-1 font-mono-label text-[10px] font-bold ${
                          ride.rideType === 'FREE'
                            ? 'bg-[#D1FF00] text-[#111111]'
                            : 'bg-[#F4F3EF] text-[#111111]'
                        }`}
                      >
                        {ride.rideType === 'FREE'
                          ? 'FREE RIDE'
                          : `PAID RIDE · ₹${ride.priceInr.toLocaleString('en-IN')}`}
                      </span>
                      <span className="bg-[#111111]/90 border border-[#333333] px-2 py-1 font-mono-label text-[9px] text-[#F4F3EF]">
                        {ride.code}
                      </span>
                    </div>

                    {/* Meteo / Weather Badge */}
                    <span className="inline-flex items-center gap-1.5 bg-[#111111]/90 border border-[#333333] px-2.5 py-1 font-mono-label text-[9px] text-[#F4F3EF]">
                      <Cloud className="h-3 w-3 text-[#D1FF00]" />
                      {ride.weatherTemp} · {ride.weatherBadge}
                    </span>
                  </div>

                  {/* Bottom Title Overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-transparent pt-14 pb-4 px-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono-label text-[10px] text-[#D1FF00] mb-1">
                        {ride.date} · {ride.flagOffTime}
                      </p>
                      <h3 className="font-display text-3xl sm:text-4xl font-black uppercase leading-none text-[#F4F3EF]">
                        {ride.title}
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-display text-3xl font-black text-[#D1FF00] leading-none">
                        {ride.distanceKm}
                      </span>
                      <span className="block font-mono-label text-[9px] text-[#F4F3EF]/80">
                        KM TOTAL
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Details */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="text-sm text-[#F4F3EF]/90 mb-4">{ride.subtitle}</p>

                    {/* Structured Route Spec Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4 mb-4 border-b border-[#2B2B2B]">
                      <div className="flex items-start gap-2.5">
                        <Route className="h-4 w-4 text-[#D1FF00] shrink-0 mt-0.5" />
                        <div>
                          <span className="block font-mono-label text-[9px] text-[#9A9A95]">
                            Route
                          </span>
                          <span className="text-xs font-medium text-[#F4F3EF]">
                            {ride.route}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <MapPin className="h-4 w-4 text-[#D1FF00] shrink-0 mt-0.5" />
                        <div>
                          <span className="block font-mono-label text-[9px] text-[#9A9A95]">
                            Meeting Point
                          </span>
                          <span className="text-xs font-medium text-[#F4F3EF]">
                            {ride.meetingPoint}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Navigation className="h-4 w-4 text-[#D1FF00] shrink-0 mt-0.5" />
                        <div>
                          <span className="block font-mono-label text-[9px] text-[#9A9A95]">
                            Difficulty / Terrain
                          </span>
                          <span className="text-xs font-medium text-[#F4F3EF]">
                            {ride.difficulty} · {ride.terrain}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Calendar className="h-4 w-4 text-[#D1FF00] shrink-0 mt-0.5" />
                        <div>
                          <span className="block font-mono-label text-[9px] text-[#9A9A95]">
                            Duration
                          </span>
                          <span className="text-xs font-medium text-[#F4F3EF]">
                            {ride.durationLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Key Highlights */}
                    <ul className="space-y-1.5 mb-5">
                      {ride.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-xs text-[#9A9A95]"
                        >
                          <span className="h-1 w-1 bg-[#D1FF00] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Slots Telemetry + Action CTA */}
                  <div className="pt-4 border-t border-[#2B2B2B]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#F4F3EF]">
                        <Users className="h-3.5 w-3.5 text-[#D1FF00]" />
                        {isWaitlist
                          ? 'PACK FULL — WAITLIST OPEN'
                          : `${ride.slotsRemaining} of ${ride.totalSlots} slots remaining`}
                      </span>
                      <span
                        className={`font-mono-label text-[9px] font-bold px-2 py-0.5 ${
                          ride.status === 'FILLING FAST'
                            ? 'text-[#D1FF00] border border-[#D1FF00]/40'
                            : isWaitlist
                            ? 'text-[#9A9A95] border border-[#333333]'
                            : 'text-[#F4F3EF] border border-[#333333]'
                        }`}
                      >
                        {ride.status}
                      </span>
                    </div>

                    {/* Hairline capacity meter */}
                    <div className="h-1 w-full bg-[#2B2B2B] mb-5 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          isWaitlist ? 'bg-[#666666]' : 'bg-[#D1FF00]'
                        }`}
                        style={{ width: `${Math.min(100, fillPct)}%` }}
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="block font-mono-label text-[9px] text-[#9A9A95]">
                          {ride.rideType === 'FREE' ? 'Registration Fee' : 'Stay / Long Ride Tariff'}
                        </span>
                        <span className="font-display text-2xl font-black uppercase text-[#F4F3EF]">
                          {ride.rideType === 'FREE'
                            ? '₹0 · Free Community Ride'
                            : `₹${ride.priceInr.toLocaleString('en-IN')} / Rider`}
                        </span>
                      </div>

                      {isWaitlist ? (
                        <button
                          onClick={() => onSelectRide(ride, 'waitlist')}
                          className="inline-flex items-center justify-center gap-2 border border-[#F4F3EF] bg-transparent px-5 py-3 font-mono-label text-[11px] font-bold text-[#F4F3EF] transition-colors hover:bg-[#F4F3EF] hover:text-[#111111] cursor-pointer"
                        >
                          <Bell className="h-3.5 w-3.5" />
                          Notify Me / Waitlist
                        </button>
                      ) : (
                        <button
                          onClick={() => onSelectRide(ride, 'register')}
                          className="inline-flex items-center justify-center gap-2 bg-[#D1FF00] px-5 py-3 font-mono-label text-[11px] font-bold text-[#111111] transition-all hover:bg-[#bde800] active:scale-[0.98] cursor-pointer"
                        >
                          {ride.rideType === 'FREE' ? 'Register Free' : 'Reserve & Pay'}
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
