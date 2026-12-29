import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, ArrowUpRight, Menu, X } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import { supabase } from '../lib/supabase' // <-- adjust path if your client is elsewhere

interface NavbarProps {
  onJoinRideClick: () => void
}

interface LiveBannerData {
  message: string
  linkUrl?: string | null
  badge: string
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Announcements', href: '#announcements' },
  { label: 'Rides', href: '#rides' },
  { label: 'Founders', href: '#founders' },
  { label: 'Rules', href: '#rules' },
  { label: 'Archive', href: '#archive' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar({ onJoinRideClick }: NavbarProps) {
  const [bannerOpen, setBannerOpen] = useState<boolean>(SITE_CONFIG.urgentBanner.active)
  const [liveBanner, setLiveBanner] = useState<LiveBannerData>({
    message: SITE_CONFIG.urgentBanner.message,
    linkUrl: null,
    badge: SITE_CONFIG.urgentBanner.badge,
  })
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fetch the latest active announcement from Supabase
  useEffect(() => {
    let isMounted = true

    async function fetchLiveAnnouncement() {
      const { data, error } = await supabase
        .from('announcements')
        .select('id, message, title, summary, link_url, is_active, tag')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      if (!isMounted || error) return

      if (data) {
        const text =
          data.message?.trim() ||
          [data.title, data.summary].filter(Boolean).join(' — ')

        if (text) {
          setLiveBanner({
            message: text,
            linkUrl: data.link_url || null,
            badge: data.tag || SITE_CONFIG.urgentBanner.badge,
          })
          setBannerOpen(true)
        }
      } else {
        // No active announcement in Supabase -> hide banner
        setBannerOpen(false)
      }
    }

    fetchLiveAnnouncement()
    return () => {
      isMounted = false
    }
  }, [])

  const scrollToSection = (href: string) => {
    setMobileOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleBannerCta = () => {
    if (liveBanner.linkUrl) {
      if (liveBanner.linkUrl.startsWith('#')) {
        scrollToSection(liveBanner.linkUrl)
      } else if (liveBanner.linkUrl.includes('#')) {
        const hash = '#' + liveBanner.linkUrl.split('#')[1]
        scrollToSection(hash)
      } else {
        window.open(liveBanner.linkUrl, '_blank', 'noopener,noreferrer')
      }
    } else {
      scrollToSection(`#${SITE_CONFIG.urgentBanner.targetId}`)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Pinned Urgent Announcement Bar */}
      <AnimatePresence initial={false}>
        {bannerOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-[#D1FF00] text-[#111111] border-b border-[#111111]/15"
          >
            <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-10">
              <div className="flex min-w-0 items-center gap-2.5 text-xs sm:text-[13px] font-medium">
                <span className="inline-flex shrink-0 items-center gap-1 bg-[#111111] px-2 py-0.5 font-mono-label text-[10px] font-bold text-[#D1FF00]">
                  <AlertTriangle className="h-3 w-3" />
                  {liveBanner.badge}
                </span>
                <p className="truncate font-semibold tracking-tight">
                  {liveBanner.message}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <button
                  onClick={handleBannerCta}
                  className="hidden sm:inline-flex items-center gap-1 font-mono-label text-[10px] font-bold underline underline-offset-4 hover:opacity-70 cursor-pointer"
                >
                  {SITE_CONFIG.urgentBanner.ctaLabel}
                  <ArrowUpRight className="h-3 w-3" />
                </button>
                <button
                  onClick={() => setBannerOpen(false)}
                  aria-label="Dismiss announcement bar"
                  className="p-0.5 hover:bg-[#111111]/10 transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sticky Navigation */}
      <nav
        className={`transition-colors duration-300 border-b ${
          scrolled
            ? 'bg-[#111111]/95 backdrop-blur-md border-[#333333]'
            : 'bg-[#111111]/85 backdrop-blur-sm border-[#242424]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#home')
            }}
            className="flex items-center gap-2.5 focus:outline-none"
          >
            <img
              src="/images/logo.jpg"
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

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.href)
                }}
                className="font-mono-label text-[11px] font-medium text-[#F4F3EF]/75 hover:text-[#D1FF00] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Primary Lime CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onJoinRideClick}
              className="hidden sm:inline-flex items-center gap-2 bg-[#D1FF00] px-4 py-2 font-mono-label text-[11px] font-bold text-[#111111] transition-transform duration-150 hover:bg-[#bde800] active:scale-[0.98] cursor-pointer"
            >
              Join a Ride
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#333333] text-[#F4F3EF] lg:hidden hover:border-[#D1FF00] hover:text-[#D1FF00] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-[#333333] bg-[#0B0B0B] lg:hidden"
            >
              <div className="flex flex-col divide-y divide-[#242424] px-4 py-2">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    className="flex items-center justify-between py-3.5 font-display text-2xl font-bold uppercase tracking-wide text-[#F4F3EF] hover:text-[#D1FF00]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono-label text-[10px] text-[#9A9A95]">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
                <div className="py-4">
                  <button
                    onClick={() => {
                      setMobileOpen(false)
                      onJoinRideClick()
                    }}
                    className="flex w-full items-center justify-center gap-2 bg-[#D1FF00] py-3.5 font-mono-label text-xs font-bold text-[#111111] cursor-pointer"
                  >
                    Join a Ride
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}