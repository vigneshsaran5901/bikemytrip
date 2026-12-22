import { motion } from 'framer-motion'
import {
  Ban,
  CheckCircle2,
  FileCheck2,
  Hand,
  Shield,
  Sparkles,
} from 'lucide-react'
import {
  CODE_PILLARS,
  HAND_SIGNALS,
  MANDATORY_GEAR,
  OVERNIGHT_EXTRAS,
} from '../data/siteConfig'

export function CodeOfTheRoad() {
  return (
    <section
      id="rules"
      className="relative bg-[#F4F3EF] text-[#111111] py-20 lg:py-28 border-b border-[#111111] overflow-hidden"
    >
      {/* Subtle light grid texture for crisp editorial break */}
      <div className="pointer-events-none absolute inset-0 grid-hairline-light opacity-70" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#111111]/20">
          <div>
            <span className="inline-block bg-[#111111] text-[#D1FF00] px-2.5 py-1 font-mono-label text-[10px] font-bold mb-3">
              04 // SAFETY PROTOCOL
            </span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.88] text-[#111111]">
              CODE OF <br className="hidden sm:block" />
              THE ROAD
            </h2>
          </div>

          <p className="max-w-md text-sm text-[#111111]/75 leading-relaxed">
            This is what separates a disciplined riding pack from a chaotic weekend convoy. Every rider reviews and accepts these rules prior to receiving their WhatsApp ride brief.
          </p>
        </div>

        {/* 4-Pillar Motorsport Code */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#111111] divide-y sm:divide-y-0 sm:divide-x divide-[#111111] mb-10 bg-white/60">
          {CODE_PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="p-6 hover:bg-[#111111] hover:text-[#F4F3EF] transition-colors duration-300 group"
            >
              <span className="font-mono-label text-[10px] font-bold text-[#111111]/50 group-hover:text-[#D1FF00] block mb-4">
                PILLAR {pillar.index}
              </span>
              <h3 className="font-display text-4xl font-black uppercase leading-none mb-3">
                {pillar.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-[#111111]/75 group-hover:text-[#F4F3EF]/80">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Clear Eligibility Banner */}
        <div className="border-2 border-[#111111] bg-[#111111] text-[#F4F3EF] p-6 sm:p-8 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#D1FF00] text-[#111111]">
              <FileCheck2 className="h-6 w-6" />
            </div>
            <div>
              <span className="font-mono-label text-[10px] font-bold text-[#D1FF00] block mb-1">
                VEHICLE & DOCUMENT ELIGIBILITY
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-black uppercase leading-none">
                155cc to 650cc · Any Bike Style Welcome
              </h3>
              <p className="mt-2 text-sm text-[#9A9A95]">
                Naked, Cruiser, ADV, Faired, or Retro — all machines ride together. Valid{' '}
                <strong className="text-[#F4F3EF]">Driving License (MCWG), RC, Insurance & PUC</strong>{' '}
                are strictly mandatory for every rollout.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {['Naked', 'Cruiser', 'ADV', 'Faired', 'Retro'].map((style) => (
              <span
                key={style}
                className="border border-[#333333] bg-[#1A1A1A] px-3 py-1.5 font-mono-label text-[10px] text-[#F4F3EF]"
              >
                {style}
              </span>
            ))}
          </div>
        </div>

        {/* Two-Column Gear Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Mandatory Every-Ride Gear */}
          <div className="border border-[#111111] bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#111111]/15">
              <div className="flex items-center gap-2.5">
                <Shield className="h-5 w-5 text-[#111111]" />
                <h3 className="font-display text-3xl font-black uppercase">
                  Mandatory Every-Ride Gear
                </h3>
              </div>
              <span className="bg-[#D1FF00] border border-[#111111] px-2.5 py-0.5 font-mono-label text-[9px] font-bold">
                NON-NEGOTIABLE
              </span>
            </div>

            <ul className="space-y-4">
              {MANDATORY_GEAR.map((gear) => (
                <li key={gear.item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#111111] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#111111]">{gear.item}</p>
                    <p className="text-xs text-[#111111]/70 mt-0.5 leading-relaxed">
                      {gear.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Long / Overnight Stay Extras */}
          <div className="border border-[#111111] bg-[#EAE8E1] p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#111111]/15">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#111111]" />
                <h3 className="font-display text-3xl font-black uppercase">
                  Long / Overnight Stay Extras
                </h3>
              </div>
              <span className="bg-[#111111] text-[#F4F3EF] px-2.5 py-0.5 font-mono-label text-[9px] font-bold">
                STAY & GHATS
              </span>
            </div>

            <ul className="space-y-4">
              {OVERNIGHT_EXTRAS.map((extra) => (
                <li key={extra.item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#111111]/80 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#111111]">{extra.item}</p>
                    <p className="text-xs text-[#111111]/70 mt-0.5 leading-relaxed">
                      {extra.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Formation, Hand Signals & Zero-Tolerance Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 border border-[#111111] bg-white p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <Hand className="h-4 w-4" />
              <span className="font-mono-label text-[10px] font-bold">
                LEAD / SWEEP MARSHAL HAND SIGNALS & FORMATION
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HAND_SIGNALS.map((sig) => (
                <div
                  key={sig.code}
                  className="border border-[#111111]/15 p-3.5 bg-[#F4F3EF]/60"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-display text-xl font-black uppercase">
                      {sig.name}
                    </span>
                    <span className="font-mono-label text-[9px] text-[#111111]/55">
                      {sig.code}
                    </span>
                  </div>
                  <p className="font-mono-label text-[9px] text-[#111111]/80 mb-1.5">
                    {sig.gesture}
                  </p>
                  <p className="text-xs text-[#111111]/70 leading-relaxed">
                    {sig.action}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 border-2 border-[#111111] bg-[#111111] text-[#F4F3EF] p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#D1FF00] text-[#111111] px-2.5 py-1 font-mono-label text-[10px] font-bold mb-4">
                <Ban className="h-3.5 w-3.5" />
                ZERO TOLERANCE
              </div>
              <h3 className="font-display text-3xl font-black uppercase leading-[1.02] mb-3">
                Speed Discipline & Sober Riding Only
              </h3>
              <p className="text-xs leading-relaxed text-[#9A9A95] mb-4">
                No alcohol or banned substances before or during any ride — immediate permanent removal from the community with zero refund on paid stays.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#333333] pt-4 text-xs text-[#F4F3EF]/90">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-[#D1FF00]" />
                Highway cruise cap: 80–95 km/h max
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-[#D1FF00]" />
                Never overtake the Lead Marshal
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-[#D1FF00]" />
                2-second buffer inside staggered formation
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
