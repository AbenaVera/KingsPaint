'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const colours = [
  { name: "Harmattan Dusk", hex: "#C4A882" },
  { name: "Accra Gold", hex: "#C9A84C" },
  { name: "Mangrove", hex: "#3D5A47" },
  { name: "Deep Laterite", hex: "#8B3A2A" },
  { name: "Coastal Mist", hex: "#B8C9CC" },
  { name: "Iron Gate", hex: "#4A4A4A" },
  { name: "Cream Bark", hex: "#E8DCC8" },
  { name: "Savanna Grass", hex: "#8A9E5A" },
  { name: "Midnight Indigo", hex: "#2C2F4A" },
  { name: "Clay Pot", hex: "#B5622A" },
  { name: "Pearl Mist", hex: "#E8E4DE" },
  { name: "Forest Floor", hex: "#5C6B3A" },
  { name: "Warm Slate", hex: "#7A7570" },
  { name: "Burnt Sienna", hex: "#A0522D" },
  { name: "Sea Foam", hex: "#9EC4B8" },
  { name: "Obsidian Night", hex: "#1A1A2E" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function ColorChart() {
  return (
    <section className="py-16 md:py-24 bg-brand-obsidian text-brand-parchment overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-medium uppercase tracking-[0.3em] text-brand-gold mb-4"
          >
            The Palette
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl italic text-brand-parchment mb-6"
          >
            Colours That Define Spaces
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-brand-smoke max-w-lg leading-relaxed"
          >
            From earthy neutrals to bold statements — every shade is crafted for Ghana&apos;s light.
          </motion.p>
        </div>

        {/* Color Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16"
        >
          {colours.map((color) => (
            <motion.div
              key={color.name}
              variants={itemVariants}
              whileHover={{ scale: 1.04 }}
              className="group relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer shadow-lg"
              style={{ backgroundColor: color.hex }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileHover={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent pt-12"
              >
                <p className="font-sans text-sm font-bold text-white mb-0.5">
                  {color.name}
                </p>
                <p className="font-sans text-xs text-white/60 uppercase tracking-wider">
                  {color.hex}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/products"
              className="inline-flex items-center px-8 py-4 border border-brand-gold text-brand-gold font-medium rounded hover:bg-brand-gold hover:text-brand-obsidian transition-all duration-300"
            >
              View Full Colour Range
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
