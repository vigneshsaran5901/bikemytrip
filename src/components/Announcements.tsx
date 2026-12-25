import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CloudRain, ShieldAlert, Radio, Sparkles } from 'lucide-react'
import { ANNOUNCEMENTS } from '../data/siteConfig'
import { supabase } from '../lib/supabase'
import type { AnnouncementCategory } from '../types'

const FILTERS: Array<'All' | AnnouncementCategory> = [
  'All',
  'Ride Update',
  'Weather',
  'Safety',
  'Event',
]

function normalizeCategory(raw: string): AnnouncementCategory {
  const upper = raw.trim().toUpperCase()
  switch (upper) {
    case 'RIDE UPDATE':
      return 'Ride Update'
    case 'WEATHER':
      return 'Weather'
    case 'SAFETY':
      return 'Safety'
    case 'EVENT':
      return 'Event'
    default:
      return 'Ride Update'
  }
}

function getCategoryIcon(category: AnnouncementCategory) {
  switch (category) {
    case 'Ride Update':
      return <Radio className="h-3.5 w-3.5" />
    case 'Weather':
      return <CloudRain className="h-3.5 w-3.5" />
    case 'Safety':
      return <ShieldAlert className="h-3.5 w-3.5" />
    case 'Event':
      return <Sparkles className="h-3.5 w-3.5" />
  }
}

export function Announcements() {
  const [activeFilter, setActiveFilter] = useState<'All' | AnnouncementCategory>('All')
  const [items, setItems] = useState(ANNOUNCEMENTS)

  useEffect(() => {
    if (!supabase) return

    let mounted = true

    supabase
      .from('announcements')
      .select('id, category, tag, priority, date, title, summary')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (mounted && !error && data && data.length > 0) {
          const mapped = data.map((row) => ({
            id: row.id,
            category: normalizeCategory(row.category),
            tag: row.tag,
            urgent: Boolean(row.priority),
            date: row.date,
            title: row.title,
            summary: row.summary,
          }))
          setItems(mapped)
        }
      })

    return () => {
      mounted = false
    }
  }, [])

  const visible =
    activeFilter === 'All'
      ? items
      : items.filter((item) => item.category === activeFilter)

  return (
    <section
      id="announcements"
      className="bg-[#111111] py-20 lg:py-24 border-b border-[#333333]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#333333]">
          <div>
            <span className="font-mono-label text-[11px] text-[#D1FF00] block mb-2">
              01 // DISPATCH BOARD
            </span>
            <h2 className="font-display text-5xl sm:text-6xl font-black uppercase leading-[0.9] text-[#F4F3EF]">
              ANNOUNCEMENTS
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const isActive = activeFilter === cat
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-2 font-mono-label text-[10px] font-semibold border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#D1FF00] text-[#111111] border-[#D1FF00]'
                      : 'bg-[#1A1A1A] text-[#9A9A95] border-[#333333] hover:border-[#F4F3EF] hover:text-[#F4F3EF]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Compact Hairline Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {visible.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`group flex flex-col justify-between border p-5 transition-colors bg-[#1A1A1A] hover:bg-[#222222] ${
                item.urgent
                  ? 'border-[#D1FF00]'
                  : 'border-[#333333] hover:border-[#D1FF00]/70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-1 font-mono-label text-[9px] font-bold ${
                      item.urgent
                        ? 'bg-[#D1FF00] text-[#111111]'
                        : 'border border-[#333333] bg-[#111111] text-[#D1FF00]'
                    }`}
                  >
                    {getCategoryIcon(item.category)}
                    {item.category}
                  </span>
                  {item.tag && (
                    <span className="font-mono-label text-[9px] text-[#9A9A95]">
                      {item.tag}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold uppercase leading-[1.05] text-[#F4F3EF] group-hover:text-[#D1FF00] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#9A9A95]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#2A2A2A] flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#9A9A95]">
                  <Calendar className="h-3 w-3" />
                  {item.date}
                </span>
                {item.urgent && (
                  <span className="inline-flex items-center gap-1.5 font-mono-label text-[9px] text-[#D1FF00]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D1FF00]" />
                    PRIORITY
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}