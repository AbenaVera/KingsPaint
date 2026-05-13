'use client'

import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, FreeMode } from 'swiper/modules'
import { fadeUp, viewportOnce } from '@/lib/motion'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/free-mode'

const colorPalettes = [
  { name: 'Harmattan Dusk', hex: '#E8DED0', code: 'KP-101' },
  { name: 'Accra Gold', hex: '#D4A574', code: 'KP-201' },
  { name: 'Mangrove', hex: '#4A5D4F', code: 'KP-301' },
  { name: 'Deep Laterite', hex: '#A65D4E', code: 'KP-401' },
  { name: 'Coastal Mist', hex: '#D4DFE6', code: 'KP-102' },
  { name: 'Iron Gate', hex: '#4A4A4A', code: 'KP-501' },
  { name: 'Cream Bark', hex: '#F5F0E6', code: 'KP-103' },
  { name: 'Savannah Grass', hex: '#8B9E6D', code: 'KP-302' },
  { name: 'Terracotta Earth', hex: '#C67D5E', code: 'KP-402' },
  { name: 'Ocean Depths', hex: '#1E5B8B', code: 'KP-601' },
]

export function ColorInspiration() {
  return (
    <section className="bg-brand-ink py-20 md:py-28 border-t border-brand-graphite overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={viewportOnce}
          className="mb-12"
        >
          <motion.h2
            variants={fadeUp}
            className="font-serif text-4xl md:text-5xl text-brand-parchment"
          >
            The Colour <span className="italic text-brand-gold">Edit</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-brand-smoke max-w-md"
          >
            A curated selection of our most beloved shades, inspired by the 
            rich textures and landscapes of Ghana.
          </motion.p>
        </motion.div>
      </div>

      {/* Swiper Carousel */}
      <div className="relative px-4 sm:px-6 lg:px-8">
        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={16}
          slidesPerView="auto"
          freeMode={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          className="!overflow-visible"
        >
          {colorPalettes.map((color, index) => (
            <SwiperSlide key={color.code} className="!w-40 sm:!w-48">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="group cursor-pointer"
              >
                <div
                  className="aspect-square rounded-lg mb-3 transition-shadow group-hover:shadow-xl group-hover:shadow-black/20"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="opacity-80 group-hover:opacity-100 transition-opacity">
                  <p className="font-serif text-brand-parchment">{color.name}</p>
                  <p className="text-xs text-brand-smoke">{color.code}</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Gradient overlays for scroll indication */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-brand-ink to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-brand-ink to-transparent pointer-events-none z-10" />
      </div>
    </section>
  )
}
