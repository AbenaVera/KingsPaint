'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ProductCard } from '@/components/products/ProductCard'
import { products as allProducts } from '@/lib/mock/products'
import { cn } from '@/lib/utils'

const categories = ['All', 'Interior', 'Exterior', 'Industrial', 'Waterproof']

export function ProductsSection() {
  const [activeTab, setActiveTab] = useState('All')

  const featuredProducts = useMemo(() => {
    // Get first 8 products that are featured or bestseller, or just first 8
    const featured = allProducts.filter(p => p.featured || p.bestseller)
    const base = featured.length >= 8 ? featured : allProducts
    return base.slice(0, 8)
  }, [])

  const filteredProducts = useMemo(() => {
    if (activeTab === 'All') return featuredProducts
    return featuredProducts.filter(
      p => p.category.toLowerCase() === activeTab.toLowerCase()
    )
  }, [activeTab, featuredProducts])

  return (
    <section className="py-16 md:py-24 bg-brand-ink overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-medium uppercase tracking-[0.3em] text-brand-gold mb-4"
          >
            This Season
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-brand-parchment mb-6"
          >
            Our Bestsellers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-brand-smoke max-w-lg leading-relaxed"
          >
            Tried, tested and trusted by contractors and homeowners across Ghana.
          </motion.p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center mb-12 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-8 border-b border-brand-graphite/50 px-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={cn(
                  "relative pb-4 text-sm font-medium tracking-widest uppercase transition-colors whitespace-nowrap",
                  activeTab === category
                    ? "text-brand-gold"
                    : "text-brand-smoke hover:text-brand-gold"
                )}
              >
                {category}
                {activeTab === category && (
                  <motion.div
                    layoutId="activeProductTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="min-h-[400px]">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              href="/products"
              className="inline-flex items-center px-10 py-4 bg-brand-gold text-brand-obsidian font-bold uppercase tracking-widest text-xs rounded hover:bg-brand-gold-light transition-colors shadow-lg"
            >
              View All Products
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
