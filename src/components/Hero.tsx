import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Compass, MapPin } from 'lucide-react'
import { SITE_CONFIG, TELEMETRY_STATS } from '../data/siteConfig'

interface HeroProps {
  onScrollTo: (id: string) => void
}

export function Hero({ onScrollTo }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Subtle GPU-friendly image parallax
  const primaryImageY = useTransform(scrollYProgress, [0, 1], [0, 64])
  const secondaryImageY = useTransform(scrollYProgress, [0, 1], [0, -36])
  const headlineX = useTransform(scrollYProgress, [0, 1], [0, -24])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative bg-[#111111] pt-28 sm:pt-32 lg:pt-36 overflow-hidden border-b border-[#333333]"
    >
      {/* Subtle architectural hairline backdrop */}
      <div className="pointer-events-none absolute inset-0 grid-hairline opacity-60" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top Metadata Micro-Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#333333] pb-4 mb-8 lg:mb-12">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 bg-[#D1FF00]" />
            <span className="font-mono-label text-[11px] text-[#F4F3EF]">
              {SITE_CONFIG.seasonLabel}
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono-label text-[10px] text-[#9A9A95]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-[#D1FF00]" />
              {SITE_CONFIG.coordinates}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Compass className="h-3 w-3" />
              ECR / GHATS / NH48
            </span>
          </div>
        </div>

        {/* Asymmetric Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end pb-14 lg:pb-20">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 xl:col-span-6 relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-mono-label text-[11px] text-[#D1FF00] mb-4"
            >
              EST. CHENNAI · DISCIPLINED GROUP RIDING
            </motion.p>

            <motion.h1
              style={{ x: headlineX }}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(4.4rem,11.5vw,9.2rem)] font-black uppercase leading-[0.86] tracking-[-0.02em] text-[#F4F3EF]"
            >
              BIKE
              <br />
              MY <span className="text-[#D1FF00]">TRIP</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-6 max-w-lg border-l-2 border-[#D1FF00] pl-4"
            >
              <p className="font-mono-label text-[11px] sm:text-xs leading-relaxed text-[#F4F3EF]">
                {SITE_CONFIG.tagline}
              </p>
              <p className="mt-2 text-sm text-[#9A9A95] leading-relaxed">
                Structured dawn coastal runs, technical hill hairpins, and overnight stays engineered with zero ego and full-armor discipline.
              </p>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                onClick={() => onScrollTo('rides')}
                className="inline-flex items-center gap-2.5 bg-[#D1FF00] px-6 py-3.5 font-mono-label text-xs font-bold text-[#111111] transition-all hover:bg-[#bde800] active:scale-[0.98] cursor-pointer"
              >
                Upcoming Rides
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => onScrollTo('rules')}
                className="inline-flex items-center gap-2.5 border border-[#333333] bg-[#1A1A1A] px-6 py-3.5 font-mono-label text-xs font-semibold text-[#F4F3EF] transition-colors hover:border-[#D1FF00] hover:text-[#D1FF00] cursor-pointer"
              >
                Explore Rules
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>

          {/* Right Offset Overlapping Image Frames */}
          <div className="lg:col-span-6 xl:col-span-6 relative">
            <div className="relative pt-4 sm:pt-8 lg:pl-6">
              {/* Primary Wide Editorial Frame */}
              <motion.div
                style={{ y: primaryImageY }}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[16/10] w-full overflow-hidden border border-[#333333] bg-[#1A1A1A]"
              >
                <img
                  src="/images/hero-ecr.jpg"
                  alt="Bike My Trip riders in formation along East Coast Road Chennai at dawn"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/40 to-transparent p-4">
                  <div>
                    <span className="font-mono-label text-[10px] text-[#D1FF00]">
                      ECR COASTAL SECTOR
                    </span>
                    <p className="font-display text-xl font-bold uppercase tracking-wide text-[#F4F3EF]">
                      05:15 AM Dawn Pack Rollout
                    </p>
                  </div>
                  <span className="hidden sm:inline-block border border-[#333333] bg-[#111111]/90 px-2.5 py-1 font-mono-label text-[10px] text-[#F4F3EF]">
                    STAGGERED 2×2
                  </span>
                </div>
              </motion.div>

              {/* Overlapping Secondary Portrait Inset (Lando-inspired editorial offset) */}
              <motion.div
                style={{ y: secondaryImageY }}
                initial={{ opacity: 0, x: -20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="hidden sm:block absolute -bottom-10 -left-6 lg:-left-10 w-40 md:w-48 lg:w-52 aspect-[3/4] overflow-hidden border-2 border-[#111111] outline outline-1 outline-[#333333] bg-[#0B0B0B] z-20"
              >
                <img
                  src="/images/hero-helmet.jpg"
                  alt="Full-face matte black helmet mandatory riding gear"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-[#111111]/90 border-t border-[#333333] px-2.5 py-1.5 flex items-center justify-between">
                  <span className="font-mono-label text-[9px] text-[#F4F3EF]">
                    ECE / DOT
                  </span>
                  <span className="h-1.5 w-1.5 bg-[#D1FF00]" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Single-Source-of-Truth Live Telemetry Strip */}
      <div className="relative border-t border-[#333333] bg-[#0B0B0B]">
        <div className="mx-auto max-w-[1440px] grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#333333]">
          {TELEMETRY_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group px-5 py-6 sm:px-7 lg:py-7 hover:bg-[#1A1A1A] transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-label text-[10px] text-[#9A9A95]">
                  {stat.label}
                </span>
                <span className="font-mono-label text-[9px] text-[#555555] group-hover:text-[#D1FF00] transition-colors">
                  0{i + 1}
                </span>
              </div>
              <div
                className={`font-display text-4xl sm:text-5xl font-black uppercase tracking-tight leading-none ${
                  stat.accent ? 'text-[#D1FF00]' : 'text-[#F4F3EF]'
                }`}
              >
                {stat.value}
              </div>
              <p className="mt-2 font-mono-label text-[10px] text-[#9A9A95]">
                {stat.sublabel}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
