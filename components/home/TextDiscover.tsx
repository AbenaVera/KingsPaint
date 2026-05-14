'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useSpring, useTransform, animate } from 'framer-motion'
import { cn } from '@/lib/utils'

function Counter({ value, suffix = "" }: { value: number, suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => setDisplayValue(Math.floor(latest))
      })
      return controls.stop
    }
  }, [isInView, value])

  return (
    <span ref={ref}>
      {displayValue}{suffix}
    </span>
  )
}

export function TextDiscover() {
  return (
    <section className="relative py-16 md:py-24 bg-brand-obsidian text-brand-parchment overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight">
              <span className="block">Discover Colour.</span>
              <span className="block italic text-brand-gold mt-2">Discover Quality.</span>
            </h2>
          </motion.div>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans font-light text-lg md:text-xl text-brand-smoke max-w-xl mb-12 leading-relaxed"
          >
            We blend tradition with technology to bring you paints that don't just cover walls, 
            but transform spaces into expressions of enduring beauty and Ghanaian heritage.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-8 md:gap-16 items-center justify-center"
          >
            <div className="flex flex-col items-center">
              <span className="font-serif text-4xl md:text-5xl text-brand-gold mb-2">
                <Counter value={40} suffix="+" />
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-brand-smoke font-medium">
                Colours Available
              </span>
            </div>
            
            <div className="h-px w-12 bg-brand-graphite hidden sm:block" />

            <div className="flex flex-col items-center">
              <span className="font-serif text-4xl md:text-5xl text-brand-gold mb-2">
                <Counter value={15} />
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-brand-smoke font-medium">
                Years of Excellence
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Divider */}
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.6, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 right-0 h-px bg-brand-gold/30 origin-center"
      />
    </section>
  )
}
