'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { Calculator, Info, RefreshCcw, ArrowRight } from 'lucide-react'
import { products } from '@/lib/mock/products'
import { formatCurrency } from '@/lib/utils'

export default function CoverageCalculatorPage() {
  const [area, setArea] = useState<string>('')
  const [selectedProduct, setSelectedProduct] = useState(products[0])
  const [coats, setCoats] = useState<number>(2)

  const litresNeeded = area 
    ? Math.ceil((parseFloat(area) / selectedProduct.coveragePerLitre) * coats)
    : 0

  const handleReset = () => {
    setArea('')
    setCoats(2)
    setSelectedProduct(products[0])
  }

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="bg-brand-obsidian min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Calculator className="h-8 w-8 text-brand-gold" />
              </motion.div>
              <h1 className="font-serif text-4xl md:text-5xl text-brand-parchment mb-4">
                Coverage <span className="italic text-brand-gold">Calculator</span>
              </h1>
              <p className="text-brand-smoke">
                Plan your project with precision. Calculate exactly how much paint you need 
                based on your room dimensions and chosen product.
              </p>
            </div>

            <div className="bg-brand-ink p-8 md:p-10 rounded-2xl border border-brand-graphite shadow-2xl">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-parchment flex items-center gap-2">
                      Total Wall Area (m²)
                      <div className="group relative">
                        <Info className="h-3.5 w-3.5 text-brand-smoke cursor-help" />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-brand-graphite text-[10px] text-brand-parchment rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                          Measure the height and width of each wall, multiply them, and add them together. Subtract area for windows and doors.
                        </div>
                      </div>
                    </label>
                    <input
                      type="number"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. 25"
                      className="w-full px-4 py-3 bg-brand-obsidian border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-parchment">Select Product</label>
                    <select
                      value={selectedProduct.id}
                      onChange={(e) => {
                        const product = products.find(p => p.id === e.target.value)
                        if (product) setSelectedProduct(product)
                      }}
                      className="w-full px-4 py-3 bg-brand-obsidian border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none appearance-none"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-parchment">Number of Coats</label>
                    <div className="flex gap-4">
                      {[1, 2, 3].map((num) => (
                        <button
                          key={num}
                          onClick={() => setCoats(num)}
                          className={`flex-1 py-3 rounded border transition-all ${
                            coats === num 
                              ? 'bg-brand-gold/10 border-brand-gold text-brand-gold font-medium' 
                              : 'bg-brand-obsidian border-brand-graphite text-brand-smoke hover:border-brand-smoke'
                          }`}
                        >
                          {num} {num === 1 ? 'Coat' : 'Coats'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="flex items-center gap-2 text-xs text-brand-smoke hover:text-brand-parchment transition-colors pt-2"
                  >
                    <RefreshCcw className="h-3 w-3" />
                    Reset Calculator
                  </button>
                </div>

                {/* Result */}
                <div className="bg-brand-obsidian p-8 rounded-xl border border-brand-graphite flex flex-col items-center justify-center text-center">
                  <p className="text-sm text-brand-smoke uppercase tracking-widest mb-2">Estimated Requirement</p>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-serif text-7xl text-brand-gold">{litresNeeded}</span>
                    <span className="font-serif text-2xl text-brand-parchment">Litres</span>
                  </div>
                  <div className="space-y-2 text-sm text-brand-smoke">
                    <p>Product: <span className="text-brand-parchment font-medium">{selectedProduct.name}</span></p>
                    <p>Coverage: <span className="text-brand-parchment font-medium">{selectedProduct.coveragePerLitre}m² / Litre</span></p>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-brand-graphite w-full">
                    <Link
                      href={`/products/${selectedProduct.slug}`}
                      className="inline-flex items-center gap-2 text-brand-gold hover:underline font-medium"
                    >
                      View Product Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Pro Tips */}
            <div className="mt-12 grid sm:grid-cols-2 gap-6">
              <div className="p-6 bg-brand-ink/40 rounded-xl border border-brand-graphite/40">
                <h3 className="text-brand-parchment font-medium mb-3">Pro Tip: Porous Surfaces</h3>
                <p className="text-sm text-brand-smoke leading-relaxed">
                  New plaster or porous surfaces may absorb more paint on the first coat. 
                  We recommend adding an extra 10% to your total for these projects.
                </p>
              </div>
              <div className="p-6 bg-brand-ink/40 rounded-xl border border-brand-graphite/40">
                <h3 className="text-brand-parchment font-medium mb-3">Colour Changes</h3>
                <p className="text-sm text-brand-smoke leading-relaxed">
                  If you are making a dramatic colour change (e.g. from dark blue to white), 
                  you may need a third coat or a dedicated primer for the best finish.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
