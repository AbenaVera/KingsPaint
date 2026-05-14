'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const slides = [
  {
    id: 1,
    headline: "Premium Paint. Lasting Finish.",
    subtext: "Shop our interior collection",
    cta: "Shop Now",
    ctaLink: "/products",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1400&q=80"
  },
  {
    id: 2,
    headline: "Colour That Speaks.",
    subtext: "Explore 40+ curated shades",
    cta: "See Colours",
    ctaLink: "/products",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1400&q=80"
  },
  {
    id: 3,
    headline: "Built for Ghana's Climate.",
    subtext: "Exterior paints that endure",
    cta: "Explore Range",
    ctaLink: "/products",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80"
  },
  {
    id: 4,
    headline: "Trade & Contractor Pricing.",
    subtext: "Bulk orders made simple",
    cta: "Contact Us",
    ctaLink: "/trade", // Updated from /contact to /trade as per existing routes
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=80"
  },
]

export function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const slideNext = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % slides.length)
  }, [])

  const slidePrev = useCallback(() => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(slideNext, 5000)
    return () => clearInterval(timer)
  }, [slideNext])

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0
    })
  }

  return (
    <section className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden bg-brand-obsidian">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.5 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = Math.abs(offset.x) > 50
            if (swipe) {
              if (offset.x > 0) slidePrev()
              else slideNext()
            }
          }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background Image */}
          <div className="relative w-full h-full">
            <Image
              src={slides[currentIndex].image}
              alt={slides[currentIndex].headline}
              fill
              priority
              className="object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-brand-obsidian/40 lg:bg-brand-obsidian/30" />
          </div>

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="font-serif text-4xl md:text-6xl lg:text-7xl text-brand-parchment mb-4 leading-tight"
                >
                  {slides[currentIndex].headline}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="font-sans text-lg md:text-xl text-brand-parchment/90 mb-8 max-w-lg"
                >
                  {slides[currentIndex].subtext}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <Link
                    href={slides[currentIndex].ctaLink}
                    className="inline-flex items-center px-8 py-4 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors"
                  >
                    {slides[currentIndex].cta}
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-8 z-10 flex items-center justify-center gap-8">
        <div className="flex items-center gap-4">
          <button
            onClick={slidePrev}
            className="p-2 rounded-full border border-brand-parchment/30 text-brand-parchment hover:bg-brand-parchment/10 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          {/* Dots */}
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1)
                  setCurrentIndex(index)
                }}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all",
                  currentIndex === index ? "bg-brand-gold w-8" : "bg-brand-parchment/30"
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={slideNext}
            className="p-2 rounded-full border border-brand-parchment/30 text-brand-parchment hover:bg-brand-parchment/10 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  )
}
