'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { fadeUp, viewportOnce } from '@/lib/motion'
import { categories } from '@/lib/mock/products'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

const collectionColors: Record<string, string> = {
  interior: 'from-brand-ash/30',
  exterior: 'from-brand-sage/30',
  industrial: 'from-brand-smoke/30',
  waterproof: 'from-blue-500/20',
  decorative: 'from-brand-gold/30',
}

const collectionImages: Record<string, string> = {
  interior: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=600&q=80',
  exterior: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
  industrial: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
  waterproof: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&q=80',
  decorative: 'https://images.unsplash.com/photo-1558618047-f4b8c8e9ab07?w=600&q=80',
}

export function FeaturedCollections() {
  return (
    <section className="bg-brand-obsidian py-20 md:py-28 overflow-hidden">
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
            className="font-serif text-4xl md:text-5xl text-brand-parchment leading-tight"
          >
            Curated
            <br />
            <span className="italic text-brand-gold">Collections</span>
          </motion.h2>
        </motion.div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="hidden lg:grid grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <CollectionCard key={category.slug} category={category} index={index} />
          ))}
        </div>

        <div className="lg:hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={16}
            slidesPerView={1.2}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              640: {
                slidesPerView: 2.2,
              },
            }}
            className="pb-12 !overflow-visible"
          >
            {categories.map((category, index) => (
              <SwiperSlide key={category.slug}>
                <CollectionCard category={category} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}

function CollectionCard({ category, index }: { category: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link href={`/collections/${category.slug}`} className="group block">
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ duration: 0.3 }}
          className="relative overflow-hidden rounded-lg bg-brand-ink border border-brand-graphite aspect-[3/4] flex flex-col"
        >
          {/* Color accent strip */}
          <div
            className={`h-1.5 bg-gradient-to-r ${collectionColors[category.slug]} to-transparent`}
          />

          {/* Background image */}
          <div
            className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity bg-cover bg-center"
            style={{ backgroundImage: `url(${collectionImages[category.slug]})` }}
          />

          {/* Content */}
          <div className="relative flex-1 flex flex-col justify-end p-5">
            <p className="text-xs uppercase tracking-widest text-brand-smoke mb-1">
              {category.count} products
            </p>
            <h3 className="font-serif text-xl text-brand-parchment group-hover:text-brand-gold transition-colors">
              {category.name}
            </h3>

            {/* Hover arrow */}
            <div className="mt-4 flex items-center gap-1 text-brand-gold opacity-0 lg:group-hover:opacity-100 transition-opacity">
              <span className="text-sm font-medium">Explore</span>
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
