'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { fadeUp, viewportOnce } from '@/lib/motion'
import { getBestsellerProducts } from '@/lib/mock/products'
import { ProductCard } from '@/components/products/ProductCard'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

export function ProductShowcase() {
  const bestsellers = getBestsellerProducts().slice(0, 4)

  return (
    <section className="bg-brand-obsidian py-20 md:py-28 border-t border-brand-graphite overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={viewportOnce}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <motion.p
              variants={fadeUp}
              className="text-xs uppercase tracking-widest text-brand-smoke mb-2"
            >
              This Season
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-4xl md:text-5xl text-brand-parchment"
            >
              Bestsellers
            </motion.h2>
          </div>
          <motion.div variants={fadeUp}>
            <Link
              href="/products?sort=bestseller"
              className="text-sm text-brand-gold hover:text-brand-gold-light transition-colors"
            >
              View all bestsellers →
            </Link>
          </motion.div>
        </motion.div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="hidden lg:grid grid-cols-4 gap-6">
          {bestsellers.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        <div className="lg:hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={16}
            slidesPerView={1.2}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: {
                slidesPerView: 2.2,
              },
            }}
            className="pb-12 !overflow-visible"
          >
            {bestsellers.map((product, index) => (
              <SwiperSlide key={product.id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
