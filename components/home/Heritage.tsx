'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Heritage() {
  return (
    <section className="py-16 md:py-24 bg-brand-obsidian text-brand-parchment overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Side - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1000&q=80"
              alt="Artisanal paint production"
              fill
              className="object-cover"
            />
            {/* Est. 2008 Badge */}
            <div className="absolute top-8 left-8 bg-brand-gold text-brand-obsidian px-4 py-2 rounded-full font-bold text-sm tracking-widest shadow-lg">
              EST. 2008
            </div>
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian/40 to-transparent" />
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-brand-gold mb-6">
              Our Heritage
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              Crafting Excellence in the <span className="italic">Heart of Accra</span>
            </h2>
            
            <div className="space-y-6 mb-12">
              <p className="font-sans font-light text-lg text-brand-smoke leading-relaxed">
                Founded in 2008, Kings Paint began with a simple yet ambitious goal: to create premium 
                coatings that celebrate the vibrant spirit of Ghana while mastering its unique tropical climate. 
                Our journey started in a small workshop in North Kaneshie, driven by a passion for quality 
                and an eye for enduring beauty.
              </p>
              <p className="font-sans font-light text-lg text-brand-smoke leading-relaxed">
                Today, we continue to blend traditional craftsmanship with modern innovation. Every tin 
                that leaves our facility is a testament to our dedication to the homes and professionals 
                who build our nation. We don't just make paint; we help you create legacies.
              </p>
            </div>

            <div className="mt-4">
              <p className="font-serif italic text-2xl text-brand-gold opacity-90">
                The Kings Paint Family
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
