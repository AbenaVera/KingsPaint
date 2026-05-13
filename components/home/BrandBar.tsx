'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 5000, suffix: '+', label: 'Projects Completed' },
  { value: 15, suffix: '+', label: 'Years of Excellence' },
  { value: 40, suffix: '+', label: 'Colour Palettes' },
  { value: 100, suffix: '%', label: 'Made in Ghana' },
]

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      className="font-serif text-4xl md:text-5xl text-brand-gold"
    >
      {isInView && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {value.toLocaleString()}{suffix}
        </motion.span>
      )}
    </motion.span>
  )
}

export function BrandBar() {
  return (
    <section className="bg-brand-ink border-y border-brand-graphite py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm text-brand-smoke">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
