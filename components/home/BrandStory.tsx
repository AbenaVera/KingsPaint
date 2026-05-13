'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { fadeUp, slideInLeft, slideInRight, viewportOnce } from '@/lib/motion'

export function BrandStory() {
  return (
    <section className="bg-brand-obsidian py-20 md:py-28 border-t border-brand-graphite overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <motion.div
            initial={slideInLeft.initial}
            whileInView={slideInLeft.animate}
            viewport={viewportOnce}
            transition={slideInLeft.transition}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80"
                alt="Artisan mixing premium paint"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-brand-gold/30 rounded-lg -z-10" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={viewportOnce}
            className="space-y-8"
          >
            <div>
              <motion.p
                variants={fadeUp}
                className="text-xs uppercase tracking-widest text-brand-smoke mb-4"
              >
                Our Heritage
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="font-serif text-4xl md:text-5xl text-brand-parchment leading-tight"
              >
                Crafted with
                <br />
                <span className="italic text-brand-gold">Purpose</span>
              </motion.h2>
            </div>

            <motion.p
              variants={fadeUp}
              className="text-brand-smoke leading-relaxed"
            >
              Since 2008, Kings Paint has been at the forefront of premium paint manufacturing 
              in Ghana. What began as a small workshop in Accra has grown into a trusted name 
              among homeowners, architects, and professional contractors across the nation.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-brand-smoke leading-relaxed"
            >
              Every tin that leaves our facility carries our commitment to excellence — 
              formulations that withstand the tropical climate, colours inspired by the 
              rich landscapes of Ghana, and a finish that speaks of quality.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-2 gap-8 pt-6 border-t border-brand-graphite"
            >
              <div>
                <p className="font-serif text-4xl text-brand-gold">40+</p>
                <p className="text-sm text-brand-smoke mt-1">Curated Colours</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-brand-gold">15</p>
                <p className="text-sm text-brand-smoke mt-1">Years of Heritage</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
