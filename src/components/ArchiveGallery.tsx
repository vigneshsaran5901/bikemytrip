import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Grid,
  MapPin,
  MoveHorizontal,
  X,
  ArrowUpRight,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { PastRide } from '../types'

interface PastRideRow {
  id: string
  title: string
  date: string
  route: string
  category?: string | null
  image_url?: string | null
  summary?: string | null
  distance?: string | null
  bikes?: string | null
  terrain?: string | null
  lead_marshal?: string | null
  coordinates?: string | null
  highlights?: string[] | null
}

function mapRowToPastRide(row: PastRideRow): PastRide {
  return {
    id: row.id,
    title: row.title,
    date: row.date,
    route: row.route,
    image: row.image_url?.trim() || '',
    distance: row.distance?.trim() || '—',
    bikes: row.bikes?.trim() || '155cc–650cc',
    terrain: row.terrain?.trim() || row.category?.trim() || 'Coastal',
    leadMarshal: row.lead_marshal?.trim() || 'Arjun',
    coordinates: row.coordinates?.trim() || 'Chennai Sector',
    story:
      row.summary?.trim() ||
      'Logged mission in the Bike My Trip archive. Full photo reel and debrief notes coming soon.',
    highlights:
      Array.isArray(row.highlights) && row.highlights.length > 0
        ? row.highlights
        : [
            'Staggered 2×2 formation',
            'Marshal-led safety briefing',
            row.category?.trim() || 'Community Ride',
          ],
  }
}

function RideImage({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B0B0B] px-4 text-center">
        <span className="font-mono-label text-[9px] text-[#D1FF00] mb-1">
          PHOTO PENDING
        </span>
        <span className="font-mono-label text-[10px] text-[#666666]">
          Upload to ride-images bucket
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}

interface TiltCardProps {
  ride: PastRide
  onClick: () => void
  className?: string
}

function ArchiveCard({ ride, onClick, className = '' }: TiltCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rotateX: (0.5 - py) * 7,
      rotateY: (px - 0.5) * 9,
    })
  }

  const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 })

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative text-left flex flex-col overflow-hidden border border-[#333333] bg-[#1A1A1A] transition-[transform,border-color] duration-200 ease-out hover:border-[#D1FF00] hover:z-10 cursor-pointer focus:outline-none focus:border-[#D1FF00] ${className}`}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0B] border-b border-[#333333]">
        <RideImage
          src={ride.image}
          alt={`${ride.title} — ${ride.route}`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Top Meta Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="bg-[#111111]/90 border border-[#333333] px-2 py-0.5 font-mono-label text-[9px] text-[#D1FF00]">
            {ride.date}
          </span>
          <span className="bg-[#111111]/90 border border-[#333333] px-2 py-0.5 font-mono-label text-[9px] text-[#F4F3EF]">
            {ride.distance}
          </span>
        </div>

        {/* Hover Reveal Bar */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-[#D1FF00] text-[#111111] px-4 py-2 flex items-center justify-between">
          <span className="font-mono-label text-[10px] font-bold">
            Open Ride Story
          </span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="font-mono-label text-[9px] text-[#9A9A95] mb-1 truncate">
            {ride.route}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-black uppercase leading-none text-[#F4F3EF] group-hover:text-[#D1FF00] transition-colors">
            {ride.title}
          </h3>
        </div>

        <div className="mt-4 pt-3 border-t border-[#2A2A2A] flex items-center justify-between font-mono-label text-[10px]">
          <span className="text-[#F4F3EF]">{ride.bikes}</span>
          <span className="text-[#9A9A95] group-hover:text-[#D1FF00] transition-colors">
            {ride.terrain}
          </span>
        </div>
      </div>
    </button>
  )
}

export function ArchiveGallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const [rides, setRides] = useState<PastRide[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'marquee' | 'grid'>('grid')
  const [terrainFilter, setTerrainFilter] = useState<string>('ALL')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }

    let mounted = true

    supabase
      .from('past_rides')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!mounted) return
        if (!error && Array.isArray(data)) {
          setRides((data as PastRideRow[]).map(mapRowToPastRide))
        } else {
          setRides([])
        }
        setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  // Scrubbed parallax horizontal shift driven by vertical scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const parallaxX = useTransform(scrollYProgress, [0, 1], [36, -64])

  const marqueeItems = useMemo(
    () => (rides.length > 1 ? [...rides, ...rides] : rides),
    [rides]
  )

  const terrains = ['ALL', 'Coastal', 'Highway', 'Day Ride', 'Hairpins', 'Forest', 'Ghats']
  const filteredGridRides =
    terrainFilter === 'ALL'
      ? rides
      : rides.filter((r) =>
          r.terrain.toLowerCase().includes(terrainFilter.toLowerCase())
        )

  const activeRide = selectedIndex !== null ? rides[selectedIndex] : null

  const goNext = () => {
    setSelectedIndex((prev) =>
      prev === null || rides.length === 0 ? null : (prev + 1) % rides.length
    )
  }

  const goPrev = () => {
    setSelectedIndex((prev) =>
      prev === null || rides.length === 0
        ? null
        : (prev - 1 + rides.length) % rides.length
    )
  }

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedIndex, rides.length])

  return (
    <section
      id="archive"
      ref={sectionRef}
      className="relative bg-[#111111] py-20 lg:py-28 border-b border-[#333333] overflow-hidden"
    >
      {/* Header */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#333333]">
          <div>
            <span className="font-mono-label text-[11px] text-[#D1FF00] block mb-2">
              05 // MISSION ARCHIVE
            </span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.88] text-[#F4F3EF]">
              PAST <span className="text-[#D1FF00]">RIDES</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="hidden sm:inline-flex items-center gap-2 font-mono-label text-[10px] text-[#9A9A95]">
              <MoveHorizontal className="h-3.5 w-3.5 text-[#D1FF00]" />
              {viewMode === 'marquee'
                ? 'Hover to pause · Click card for story'
                : 'Filter archive by terrain'}
            </p>

            {rides.length > 0 && (
              <button
                onClick={() =>
                  setViewMode((prev) => (prev === 'marquee' ? 'grid' : 'marquee'))
                }
                className="inline-flex items-center gap-2 border border-[#D1FF00] bg-[#1A1A1A] px-4 py-2.5 font-mono-label text-[11px] font-bold text-[#D1FF00] hover:bg-[#D1FF00] hover:text-[#111111] transition-colors cursor-pointer"
              >
                <Grid className="h-3.5 w-3.5" />
                {viewMode === 'marquee' ? 'View All Rides' : 'Back to Reel'}
              </button>
            )}
          </div>
        </div>

        {/* Terrain Filter Strip (only in Grid mode) */}
        <AnimatePresence>
          {viewMode === 'grid' && rides.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-2 pt-5">
                {terrains.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTerrainFilter(t)}
                    className={`px-3.5 py-2 font-mono-label text-[10px] font-semibold border transition-colors cursor-pointer ${
                      terrainFilter === t
                        ? 'bg-[#D1FF00] text-[#111111] border-[#D1FF00]'
                        : 'bg-[#1A1A1A] text-[#9A9A95] border-[#333333] hover:text-[#F4F3EF]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      {loading ? (
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[0, 1].map((n) => (
              <div
                key={n}
                className="h-72 border border-[#333333] bg-[#1A1A1A] animate-pulse"
              />
            ))}
          </div>
        </div>
      ) : rides.length === 0 ? (
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="py-12 text-center font-mono-label text-xs text-[#9A9A95] border border-[#333333]">
            No past rides logged in Supabase yet.
          </p>
        </div>
      ) : viewMode === 'marquee' ? (
        <div className="relative marquee-container border-y border-[#333333] py-8 bg-[#0B0B0B]/60 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#111111] to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#111111] to-transparent z-20" />

          <motion.div style={{ x: parallaxX }}>
            <div className="marquee-track gap-5 px-4">
              {marqueeItems.map((ride, idx) => (
                <ArchiveCard
                  key={`${ride.id}-${idx}`}
                  ride={ride}
                  onClick={() => setSelectedIndex(idx % rides.length)}
                  className="w-[300px] sm:w-[360px] lg:w-[400px] shrink-0"
                />
              ))}
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {filteredGridRides.map((ride) => {
              const originalIndex = rides.findIndex((p) => p.id === ride.id)
              return (
                <ArchiveCard
                  key={ride.id}
                  ride={ride}
                  onClick={() => setSelectedIndex(originalIndex)}
                />
              )
            })}
          </div>
          {filteredGridRides.length === 0 && (
            <p className="py-12 text-center font-mono-label text-xs text-[#9A9A95] border border-[#333333]">
              No past rides match that terrain filter yet.
            </p>
          )}
        </div>
      )}

      {/* Full-Screen Lightbox / Story Drawer */}
      <AnimatePresence>
        {activeRide && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0B0B]/95 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setSelectedIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return
              const delta = e.changedTouches[0].clientX - touchStartX.current
              if (delta < -50) goNext()
              if (delta > 50) goPrev()
              touchStartX.current = null
            }}
          >
            <motion.div
              key={activeRide.id}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto border border-[#333333] bg-[#111111] grid grid-cols-1 lg:grid-cols-12"
            >
              <button
                onClick={() => setSelectedIndex(null)}
                aria-label="Close ride story"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center bg-[#111111]/90 border border-[#333333] text-[#F4F3EF] hover:border-[#D1FF00] hover:text-[#D1FF00] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative lg:col-span-7 bg-[#0B0B0B] border-b lg:border-b-0 lg:border-r border-[#333333] min-h-[260px]">
                <RideImage
                  src={activeRide.image}
                  alt={activeRide.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-[#111111]/90 border border-[#333333] px-2.5 py-1 font-mono-label text-[9px] text-[#F4F3EF]">
                    <MapPin className="h-3 w-3 text-[#D1FF00]" />
                    {activeRide.coordinates}
                  </span>
                  <span className="bg-[#D1FF00] text-[#111111] px-2.5 py-1 font-mono-label text-[10px] font-bold">
                    {selectedIndex + 1} / {rides.length}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono-label text-[10px] text-[#D1FF00] block mb-2">
                    ARCHIVE LOG // {activeRide.date}
                  </span>
                  <h3 className="font-display text-4xl sm:text-5xl font-black uppercase leading-[0.92] text-[#F4F3EF] mb-2">
                    {activeRide.title}
                  </h3>
                  <p className="font-mono-label text-[10px] text-[#9A9A95] pb-5 mb-5 border-b border-[#2B2B2B]">
                    {activeRide.route}
                  </p>

                  <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="border border-[#2B2B2B] bg-[#1A1A1A] p-3">
                      <span className="block font-mono-label text-[8px] text-[#9A9A95]">
                        Distance
                      </span>
                      <span className="font-display text-xl font-bold text-[#D1FF00]">
                        {activeRide.distance}
                      </span>
                    </div>
                    <div className="border border-[#2B2B2B] bg-[#1A1A1A] p-3">
                      <span className="block font-mono-label text-[8px] text-[#9A9A95]">
                        Turnout
                      </span>
                      <span className="font-display text-xl font-bold text-[#F4F3EF]">
                        {activeRide.bikes}
                      </span>
                    </div>
                    <div className="border border-[#2B2B2B] bg-[#1A1A1A] p-3">
                      <span className="block font-mono-label text-[8px] text-[#9A9A95]">
                        Lead
                      </span>
                      <span className="text-[11px] font-semibold text-[#F4F3EF] leading-tight block mt-1">
                        {activeRide.leadMarshal.split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#F4F3EF]/85 mb-5">
                    {activeRide.story}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {activeRide.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs text-[#9A9A95]"
                      >
                        <span className="h-1.5 w-1.5 bg-[#D1FF00] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#333333]">
                  <button
                    onClick={goPrev}
                    className="inline-flex items-center gap-1.5 border border-[#333333] px-4 py-2 font-mono-label text-[10px] font-bold text-[#F4F3EF] hover:border-[#D1FF00] hover:text-[#D1FF00] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </button>
                  <span className="hidden sm:inline font-mono-label text-[9px] text-[#666666]">
                    Use ← / → keys
                  </span>
                  <button
                    onClick={goNext}
                    className="inline-flex items-center gap-1.5 bg-[#D1FF00] px-4 py-2 font-mono-label text-[10px] font-bold text-[#111111] hover:bg-[#bde800] transition-colors cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}