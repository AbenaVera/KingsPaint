'use client'

interface MarqueeProps {
  items: string[]
  speed?: number
}

export function Marquee({ items, speed = 30 }: MarqueeProps) {
  const content = items.join(' · ')

  return (
    <div className="overflow-hidden whitespace-nowrap py-4">
      <div
        className="inline-flex animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        <span className="text-xs font-medium uppercase tracking-widest text-brand-smoke px-4">
          {content} ·
        </span>
        <span className="text-xs font-medium uppercase tracking-widest text-brand-smoke px-4">
          {content} ·
        </span>
        <span className="text-xs font-medium uppercase tracking-widest text-brand-smoke px-4">
          {content} ·
        </span>
        <span className="text-xs font-medium uppercase tracking-widest text-brand-smoke px-4">
          {content} ·
        </span>
      </div>
    </div>
  )
}
