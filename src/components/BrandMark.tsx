interface BrandMarkProps {
  compact?: boolean
  inverted?: boolean
}

export function BrandMark({ compact = false, inverted = false }: BrandMarkProps) {
  const strokeColor = inverted ? '#111111' : '#F4F3EF'
  const badgeBg = inverted ? '#111111' : '#D1FF00'
  const badgeText = inverted ? '#D1FF00' : '#111111'

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Sharp geometric motorsport emblem */}
      <div
        className="relative flex h-8 w-8 items-center justify-center shrink-0"
        style={{ backgroundColor: badgeBg }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 17L8.5 7H14.5L11.5 12.5H16.5L13 17H3Z"
            fill={badgeText}
          />
          <path d="M16 7H21L18.5 11.5H13.5L16 7Z" fill={badgeText} />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className="font-display text-[22px] font-black tracking-[0.04em] uppercase"
            style={{ color: strokeColor }}
          >
            BIKE MY TRIP
          </span>
          <span
            className="font-mono-label text-[9px] font-semibold mt-0.5 opacity-70"
            style={{ color: strokeColor }}
          >
            CHN // 155–650CC
          </span>
        </div>
      )}
    </div>
  )
}
