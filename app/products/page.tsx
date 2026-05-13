'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { ProductCard } from '@/components/products/ProductCard'
import { products, categories, finishes, type Product } from '@/lib/mock/products'
import { cn } from '@/lib/utils'

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'rating'

export default function ProductsPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedFinishes, setSelectedFinishes] = useState<string[]>([])
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) => selectedCategories.includes(p.category))
    }

    // Finish filter
    if (selectedFinishes.length > 0) {
      filtered = filtered.filter((p) => selectedFinishes.includes(p.finish))
    }

    // In stock filter
    if (inStockOnly) {
      filtered = filtered.filter((p) => p.inStock)
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.volumes[0].price - b.volumes[0].price)
        break
      case 'price-desc':
        filtered.sort((a, b) => b.volumes[0].price - a.volumes[0].price)
        break
      case 'newest':
        filtered.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0))
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'featured':
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return filtered
  }, [selectedCategories, selectedFinishes, inStockOnly, sortBy])

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    )
  }

  const toggleFinish = (finish: string) => {
    setSelectedFinishes((prev) =>
      prev.includes(finish) ? prev.filter((f) => f !== finish) : [...prev, finish]
    )
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedFinishes([])
    setInStockOnly(false)
  }

  const activeFilterCount = selectedCategories.length + selectedFinishes.length + (inStockOnly ? 1 : 0)

  const FilterSidebar = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-sm font-medium text-brand-parchment mb-4">Category</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.slug} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.slug)}
                onChange={() => toggleCategory(cat.slug)}
                className="w-4 h-4 rounded border-brand-graphite bg-brand-ink text-brand-gold focus:ring-brand-gold focus:ring-offset-0"
              />
              <span className="text-sm text-brand-smoke group-hover:text-brand-parchment transition-colors">
                {cat.name}
              </span>
              <span className="text-xs text-brand-smoke ml-auto">({cat.count})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Finish */}
      <div>
        <h3 className="text-sm font-medium text-brand-parchment mb-4">Finish</h3>
        <div className="space-y-2">
          {finishes.map((finish) => (
            <label key={finish} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedFinishes.includes(finish)}
                onChange={() => toggleFinish(finish)}
                className="w-4 h-4 rounded border-brand-graphite bg-brand-ink text-brand-gold focus:ring-brand-gold focus:ring-offset-0"
              />
              <span className="text-sm text-brand-smoke group-hover:text-brand-parchment transition-colors">
                {finish}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div>
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 rounded border-brand-graphite bg-brand-ink text-brand-gold focus:ring-brand-gold focus:ring-offset-0"
          />
          <span className="text-sm text-brand-smoke group-hover:text-brand-parchment transition-colors">
            In Stock Only
          </span>
        </label>
      </div>

      {/* Clear Filters */}
      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="text-sm text-brand-gold hover:text-brand-gold-light transition-colors"
        >
          Clear all filters
        </button>
      )}
    </div>
  )

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="bg-brand-obsidian min-h-screen pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="font-serif text-4xl md:text-5xl text-brand-parchment">
              All <span className="italic text-brand-gold">Products</span>
            </h1>
            <p className="mt-2 text-brand-smoke">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-28">
                <FilterSidebar />
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-brand-graphite">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-brand-graphite rounded text-brand-parchment hover:border-brand-smoke transition-colors"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 text-xs bg-brand-gold text-brand-obsidian rounded">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                {/* Active Filters */}
                <div className="hidden lg:flex items-center gap-2 flex-wrap">
                  {selectedCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => toggleCategory(cat)}
                      className="flex items-center gap-1 px-3 py-1 bg-brand-ink border border-brand-graphite rounded text-sm text-brand-parchment hover:border-brand-smoke transition-colors"
                    >
                      {categories.find((c) => c.slug === cat)?.name}
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                  {selectedFinishes.map((finish) => (
                    <button
                      key={finish}
                      onClick={() => toggleFinish(finish)}
                      className="flex items-center gap-1 px-3 py-1 bg-brand-ink border border-brand-graphite rounded text-sm text-brand-parchment hover:border-brand-smoke transition-colors"
                    >
                      {finish}
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                </div>

                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="appearance-none bg-brand-ink border border-brand-graphite rounded px-4 py-2 pr-10 text-sm text-brand-parchment focus:outline-none focus:border-brand-gold cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="newest">Newest</option>
                    <option value="rating">Best Rated</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-smoke pointer-events-none" />
                </div>
              </div>

              {/* Products Grid */}
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Empty State */}
              {filteredProducts.length === 0 && (
                <div className="text-center py-20">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-brand-ink flex items-center justify-center">
                    <SlidersHorizontal className="h-10 w-10 text-brand-smoke" />
                  </div>
                  <h2 className="font-serif text-2xl text-brand-parchment mb-2">
                    No products found
                  </h2>
                  <p className="text-brand-smoke mb-6">
                    Try adjusting your filters to find what you&apos;re looking for.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="px-6 py-3 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filters Sheet */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-brand-obsidian border-t border-brand-graphite rounded-t-2xl max-h-[80vh] overflow-y-auto lg:hidden"
            >
              <div className="sticky top-0 bg-brand-obsidian border-b border-brand-graphite px-4 py-4 flex items-center justify-between">
                <h2 className="font-serif text-xl text-brand-parchment">Filters</h2>
                <button
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="p-2 text-brand-smoke hover:text-brand-parchment transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4">
                <FilterSidebar />
              </div>
              <div className="sticky bottom-0 bg-brand-obsidian border-t border-brand-graphite p-4">
                <button
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="w-full py-3 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </>
  )
}
