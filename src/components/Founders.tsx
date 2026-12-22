import { motion } from 'framer-motion'
import { ArrowUpRight, Gauge, Mail } from 'lucide-react'
import { FOUNDERS } from '../data/siteConfig'

function InstagramIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function Founders() {
  return (
    <section
      id="founders"
      className="bg-[#0B0B0B] py-20 lg:py-28 border-b border-[#333333]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#333333]">
          <div>
            <span className="font-mono-label text-[11px] text-[#D1FF00] block mb-2">
              02 // COMMAND CREW
            </span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.88] text-[#F4F3EF]">
              THE <span className="text-[#D1FF00]">FOUNDERS</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#9A9A95] leading-relaxed">
            Three Chennai riders who turned Sunday dawn rollouts into a structured, zero-ego motorcycle collective built on precision, armor, and trust.
          </p>
        </div>

        {/* 3-Column Editorial Portrait Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {FOUNDERS.map((founder, idx) => (
            <motion.article
              key={founder.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative flex flex-col border border-[#333333] bg-[#141414] transition-colors duration-300 hover:border-[#D1FF00]"
            >
              {/* Portrait Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#111111] border-b border-[#333333]">
                <img
                  src={founder.portrait}
                  alt={`${founder.name} — ${founder.role} at Bike My Trip Chennai`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />

                {/* Top Corner Number Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-2 bg-[#111111]/90 border border-[#333333] px-2.5 py-1">
                  <span className="font-mono-label text-[10px] font-bold text-[#D1FF00]">
                    {founder.number}
                  </span>
                  <span className="h-3 w-px bg-[#333333]" />
                  <span className="font-mono-label text-[9px] text-[#F4F3EF]">
                    {founder.engineCc}
                  </span>
                </div>

                {/* Bottom Role Gradient Strip */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-transparent pt-16 pb-4 px-5">
                  <span className="inline-block bg-[#D1FF00] px-2.5 py-1 font-mono-label text-[9px] font-bold text-[#111111] mb-2">
                    {founder.role}
                  </span>
                  <h3 className="font-display text-5xl font-black uppercase leading-none text-[#F4F3EF] tracking-tight">
                    {founder.name}
                  </h3>
                </div>
              </div>

              {/* Card Meta & Bio */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#242424]">
                    <div className="flex items-center gap-2 text-xs text-[#F4F3EF]">
                      <Gauge className="h-3.5 w-3.5 text-[#D1FF00] shrink-0" />
                      <span className="font-semibold">{founder.bike}</span>
                    </div>
                    <span className="font-mono-label text-[9px] text-[#9A9A95] shrink-0">
                      {founder.kmLogged}
                    </span>
                  </div>

                  <p className="text-[13px] leading-relaxed text-[#9A9A95]">
                    {founder.bio}
                  </p>
                </div>

                {/* Social / Contact Bar */}
                <div className="mt-5 pt-4 border-t border-[#242424] flex items-center justify-between">
                  <a
                    href={founder.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#F4F3EF] hover:text-[#D1FF00] transition-colors"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    Instagram
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={`mailto:${founder.email}?subject=Bike%20My%20Trip%20-%20Message%20for%20${founder.name}`}
                    className="inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#9A9A95] hover:text-[#D1FF00] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Connect
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
