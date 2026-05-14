'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const brands = [
  { name: "Dulux", country: "UK" },
  { name: "Nippon Paint", country: "Japan" },
  { name: "Berger", country: "India" },
  { name: "Crown Paints", country: "Kenya" },
  { name: "Jotun", country: "Norway" },
  { name: "Sikkens", country: "Netherlands" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function Brands() {
  return (
    <section className="relative py-14 md:py-20 bg-brand-ink border-y border-brand-graphite overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-medium uppercase tracking-[0.3em] text-brand-smoke mb-4"
          >
            Our Brands
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl text-brand-parchment"
          >
            Trusted Names, <span className="italic text-brand-gold">Premium Quality</span>
          </motion.h2>
        </div>

        {/* Brands Grid/Scroll Area */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex overflow-x-auto pb-8 md:pb-0 md:grid md:grid-cols-3 lg:grid-cols-6 gap-6 no-scrollbar"
        >
          {brands.map((brand) => (
            <motion.div
              key={brand.name}
              variants={itemVariants}
              whileHover={{ y: -6, borderColor: "var(--brand-gold)" }}
              className="flex-shrink-0 w-48 md:w-full aspect-[3/2] flex flex-col items-center justify-center p-6 bg-brand-obsidian border border-brand-graphite rounded-xl transition-colors cursor-default"
            >
              <h3 className="font-serif text-xl font-bold text-brand-parchment mb-1">
                {brand.name}
              </h3>
              <span className="font-sans text-[10px] uppercase tracking-widest text-brand-smoke">
                {brand.country}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
