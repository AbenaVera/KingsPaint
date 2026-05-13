'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { Marquee } from '@/components/ui/Marquee'

export function Hero() {
  return (
    <section className="relative min-h-screen bg-brand-obsidian overflow-hidden">
      {/* Background abstract paint smear */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-brand-gold/10 via-brand-rust/5 to-transparent blur-3xl" />
        <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-brand-sage/10 via-brand-ash/5 to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-5 gap-12 items-center min-h-[calc(100vh-12rem)]">
          {/* Left Column - Content */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="lg:col-span-3 space-y-8"
          >
            {/* Eyebrow */}
            <motion.p
              variants={fadeUp}
              className="text-xs font-medium uppercase tracking-widest text-brand-ash"
            >
              Est. 2008 &middot; Accra, Ghana
            </motion.p>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-brand-parchment leading-none tracking-tight"
            >
              Paint that
              <br />
              <span className="italic text-brand-gold">outlasts</span> time.
            </motion.h1>

            {/* Subline */}
            <motion.p
              variants={fadeUp}
              className="max-w-md text-lg text-brand-smoke leading-relaxed"
            >
              Premium formulations crafted for the discerning homeowner and professional alike. 
              Beauty that endures.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-8 py-4 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-all hover:gap-3"
              >
                Shop Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/collections/interior"
                className="inline-flex items-center gap-2 px-8 py-4 border border-brand-parchment/30 text-brand-parchment font-medium rounded hover:border-brand-gold hover:text-brand-gold transition-colors"
              >
                Explore Colours
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column - Featured Products Stack */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 hidden lg:block"
          >
            <div className="relative">
              {/* Stacked product cards */}
              <div className="relative w-full aspect-[4/5]">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-0 right-0 w-4/5 aspect-[4/5] bg-brand-ink rounded-lg border border-brand-graphite p-6 shadow-2xl"
                >
                  <div className="h-3/5 rounded bg-gradient-to-br from-brand-ash/20 to-brand-graphite mb-4" />
                  <p className="text-xs uppercase tracking-widest text-brand-smoke mb-1">Interior</p>
                  <h3 className="font-serif text-lg text-brand-parchment">Silkstone Emulsion</h3>
                  <p className="text-brand-gold font-serif mt-2">GHS 45 – 720</p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute bottom-0 left-0 w-4/5 aspect-[4/5] bg-brand-ink rounded-lg border border-brand-graphite p-6 shadow-2xl"
                >
                  <div className="h-3/5 rounded bg-gradient-to-br from-brand-gold/20 to-brand-graphite mb-4" />
                  <p className="text-xs uppercase tracking-widest text-brand-smoke mb-1">Decorative</p>
                  <h3 className="font-serif text-lg text-brand-parchment">Metallic Finish</h3>
                  <p className="text-brand-gold font-serif mt-2">GHS 48 – 195</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Marquee */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-brand-graphite bg-brand-obsidian/80 backdrop-blur-sm">
        <Marquee
          items={[
            'INTERIOR',
            'EXTERIOR',
            'INDUSTRIAL',
            'WATERPROOF',
            'DECORATIVE',
            'NATIONWIDE DELIVERY',
            'PREMIUM FORMULAS',
            'MADE IN GHANA',
          ]}
        />
      </div>
    </section>
  )
}
