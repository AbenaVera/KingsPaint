'use client'

import { use } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { ProductCard } from '@/components/products/ProductCard'
import { getProductsByCategory, categories, type Product } from '@/lib/mock/products'
import { fadeUp, viewportOnce } from '@/lib/motion'
import { notFound } from 'next/navigation'

const categoryDescriptions: Record<string, { title: string; description: string }> = {
  interior: {
    title: 'Interior Collection',
    description: 'Transform your living spaces with our premium interior paints. From luxurious matte emulsions to durable satin finishes, discover colours that inspire.',
  },
  exterior: {
    title: 'Exterior Collection',
    description: 'Protect and beautify your property with weather-resistant exterior coatings. Engineered to withstand tropical climates while maintaining their beauty.',
  },
  industrial: {
    title: 'Industrial Collection',
    description: 'Heavy-duty solutions for demanding environments. Epoxy floors, anti-rust primers, and specialty coatings built for performance.',
  },
  waterproof: {
    title: 'Waterproof Collection',
    description: 'Keep moisture at bay with our comprehensive waterproofing range. From roof membranes to basement sealers, protect your investment.',
  },
  decorative: {
    title: 'Decorative Collection',
    description: 'Make a statement with metallic finishes, chalk paints, and textured effects. Create unique spaces that reflect your personal style.',
  },
}

interface CollectionPageProps {
  params: Promise<{ category: string }>
}

export default function CollectionPage({ params }: CollectionPageProps) {
  const { category } = use(params)
  const categoryData = categories.find((c) => c.slug === category)

  if (!categoryData) {
    notFound()
  }

  const products = getProductsByCategory(category as Product['category'])
  const { title, description } = categoryDescriptions[category] || {
    title: categoryData.name,
    description: '',
  }

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="bg-brand-obsidian min-h-screen pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <motion.div
            initial="initial"
            animate="animate"
            className="mb-12"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs uppercase tracking-widest text-brand-smoke mb-4"
            >
              {products.length} Products
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-parchment mb-4"
            >
              {title.split(' ')[0]}{' '}
              <span className="italic text-brand-gold">{title.split(' ').slice(1).join(' ')}</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-brand-smoke max-w-2xl leading-relaxed"
            >
              {description}
            </motion.p>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {products.length === 0 && (
            <div className="text-center py-20">
              <h2 className="font-serif text-2xl text-brand-parchment mb-2">
                No products in this collection
              </h2>
              <p className="text-brand-smoke">
                Check back soon for new additions.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
