import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail, Minus, Plus, MapPin } from 'lucide-react'
import { FAQ_ITEMS, SITE_CONFIG } from '../data/siteConfig'

function InstagramIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function YoutubeIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  )
}

interface FaqAndFooterProps {
  onScrollTo: (id: string) => void
  onJoinRideClick: () => void
}

export function FaqAndFooter({ onScrollTo, onJoinRideClick }: FaqAndFooterProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  return (
    <>
      {/* FAQ Accordion Section */}
      <section
        id="faq"
        className="bg-[#0B0B0B] py-20 lg:py-28 border-b border-[#333333]"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Intro Column */}
            <div className="lg:col-span-4">
              <span className="font-mono-label text-[11px] text-[#D1FF00] block mb-2">
                06 // BRIEFING DESK
              </span>
              <h2 className="font-display text-5xl sm:text-6xl font-black uppercase leading-[0.88] text-[#F4F3EF]">
                FREQUENT <br />
                <span className="text-[#D1FF00]">QUESTIONS</span>
              </h2>
              <p className="mt-4 text-sm text-[#9A9A95] leading-relaxed">
                Straight answers about joining our Chennai pack, bike displacement limits, riding gear, refunds, and pillion rules.
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="mt-6 inline-flex items-center gap-2 border border-[#333333] bg-[#1A1A1A] px-4 py-2.5 font-mono-label text-[10px] font-bold text-[#F4F3EF] hover:border-[#D1FF00] hover:text-[#D1FF00] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#D1FF00]" />
                {SITE_CONFIG.email}
              </a>
            </div>

            {/* Right Accordion Column */}
            <div className="lg:col-span-8 border-t border-[#333333]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id
                return (
                  <div
                    key={item.id}
                    className={`border-b border-[#333333] transition-colors ${
                      isOpen ? 'bg-[#141414]' : 'hover:bg-[#141414]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 px-4 sm:px-5 text-left cursor-pointer"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <span className="font-mono-label text-[9px] text-[#D1FF00] shrink-0 w-28">
                          {item.tag}
                        </span>
                        <span className="font-display text-2xl sm:text-[26px] font-bold uppercase leading-tight text-[#F4F3EF]">
                          {item.question}
                        </span>
                      </div>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                          isOpen
                            ? 'border-[#D1FF00] bg-[#D1FF00] text-[#111111]'
                            : 'border-[#333333] text-[#F4F3EF]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 px-4 sm:px-5 sm:pl-[148px] text-sm leading-relaxed text-[#9A9A95] max-w-3xl">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* High-Contrast 3-Zone Motorsport Footer */}
      <footer className="bg-[#111111] text-[#F4F3EF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {/* Top 3-Zone Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#333333] border-b border-[#333333]">
            {/* Zone 1: Brand Mark & Tagline */}
            <div className="md:col-span-5 py-12 md:pr-10 flex flex-col justify-between gap-6">
              <div>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault()
                    onScrollTo('home')
                  }}
                  className="inline-flex items-center gap-2.5 focus:outline-none"
                >
                  <img
                    src="/images/logo.png"
                    alt={SITE_CONFIG.brandName}
                    className="h-9 w-9 object-contain"
                  />
                  <div className="leading-tight">
                    <span className="block font-display text-lg font-black uppercase tracking-wide text-[#F4F3EF]">
                      {SITE_CONFIG.brandName}
                    </span>
                    <span className="block font-mono-label text-[9px] text-[#9A9A95]">
                      CHN // 155-650CC
                    </span>
                  </div>
                </a>
                <p className="mt-4 font-mono-label text-[11px] text-[#D1FF00]">
                  Bike My Trip • Chennai, Tamil Nadu
                </p>
                <p className="mt-3 text-sm text-[#9A9A95] max-w-sm leading-relaxed">
                  155cc to 650cc. Any style. One pack. Built for riders who respect tarmac, safety gear, and early-morning discipline.
                </p>
              </div>
              <button
                onClick={onJoinRideClick}
                className="inline-flex w-fit items-center gap-2 bg-[#D1FF00] px-5 py-3 font-mono-label text-[11px] font-bold text-[#111111] hover:bg-[#bde800] transition-colors cursor-pointer"
              >
                Join Next Ride
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Zone 2: Quick Links */}
            <div className="md:col-span-3 py-12 md:px-8">
              <span className="font-mono-label text-[10px] text-[#9A9A95] block mb-5">
                Quick Navigation
              </span>
              <ul className="space-y-3">
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'Announcements', id: 'announcements' },
                  { label: 'Upcoming Rides', id: 'rides' },
                  { label: 'Founders', id: 'founders' },
                  { label: 'Code & Gear Rules', id: 'rules' },
                  { label: 'Past Rides Archive', id: 'archive' },
                  { label: 'FAQ', id: 'faq' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => onScrollTo(link.id)}
                      className="font-mono-label text-[11px] text-[#F4F3EF]/80 hover:text-[#D1FF00] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Zone 3: Contact, Social & Partner Strip */}
            <div className="md:col-span-4 py-12 md:pl-10 flex flex-col justify-between gap-6">
              <div>
                <span className="font-mono-label text-[10px] text-[#9A9A95] block mb-5">
                  HQ & Official Dispatch
                </span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 font-display text-2xl sm:text-3xl font-black uppercase text-[#F4F3EF] hover:text-[#D1FF00] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
                <p className="mt-2 inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#9A9A95]">
                  <MapPin className="h-3.5 w-3.5 text-[#D1FF00]" />
                  {SITE_CONFIG.city} · {SITE_CONFIG.coordinates}
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#333333] bg-[#1A1A1A] px-3 py-2 font-mono-label text-[10px] text-[#F4F3EF] hover:border-[#D1FF00] hover:text-[#D1FF00] transition-colors"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    Instagram
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#333333] bg-[#1A1A1A] px-3 py-2 font-mono-label text-[10px] text-[#F4F3EF] hover:border-[#D1FF00] hover:text-[#D1FF00] transition-colors"
                  >
                    <YoutubeIcon className="h-3.5 w-3.5" />
                    YouTube
                  </a>
                </div>
              </div>

              <div className="border-t border-[#242424] pt-4">
                <span className="font-mono-label text-[9px] text-[#666666] block mb-2">
                  Safety & Community Partners
                </span>
                <div className="flex flex-wrap gap-4 font-mono-label text-[10px] text-[#9A9A95]">
                  <span>ECR RIDERS ASSOC.</span>
                  <span>•</span>
                  <span>CHENNAI FIRST-AID</span>
                  <span>•</span>
                  <span>MOTO-TECH CHN</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal / Safety Disclaimer Bar */}
          <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-[11px] text-[#9A9A95]">
            <p className="max-w-3xl leading-relaxed">
              <strong className="text-[#F4F3EF]">Ride Safety Disclaimer:</strong>{' '}
              Motorcycling involves inherent risk. All Bike My Trip riders participate voluntarily with valid MCWG license, legal RC, active insurance, PUC, and certified protective gear. We maintain a zero-tolerance stance on reckless riding, racing on public roads, and alcohol/substance use.
            </p>
            <p className="font-mono-label text-[10px] text-[#F4F3EF] shrink-0">
              © 2026 Bike My Trip
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}