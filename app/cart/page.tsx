'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Truck, RotateCcw } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { useCartStore } from '@/store/cartStore'
import { formatCurrency } from '@/lib/utils'

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    getSubtotal,
    getTotal,
    discount,
    promoCode,
  } = useCartStore()

  const subtotal = getSubtotal()
  const total = getTotal()
  const shipping = subtotal > 200 ? 0 : 15
  const discountAmount = (subtotal * discount) / 100

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="bg-brand-obsidian min-h-screen pt-32 pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-brand-ink flex items-center justify-center">
              <ShoppingBag className="h-12 w-12 text-brand-smoke" />
            </div>
            <h1 className="font-serif text-4xl text-brand-parchment mb-4">Your Cart is Empty</h1>
            <p className="text-brand-smoke mb-8 max-w-md mx-auto">
              Looks like you haven&apos;t added any premium paints to your cart yet. 
              Explore our collections to get started.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors"
            >
              Start Shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="bg-brand-obsidian min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-5xl text-brand-parchment mb-12">
            Shopping <span className="italic text-brand-gold">Cart</span>
          </h1>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 text-xs font-medium uppercase tracking-widest text-brand-smoke border-b border-brand-graphite">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>

              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.div
                      key={`${item.productId}-${item.volume}-${item.colorName}`}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-6 bg-brand-ink rounded-xl border border-brand-graphite"
                    >
                      {/* Product Info */}
                      <div className="col-span-1 md:col-span-6 flex gap-4">
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-brand-graphite flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.productName}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-col justify-center">
                          <h3 className="font-medium text-brand-parchment hover:text-brand-gold transition-colors">
                            <Link href={`/products/${item.productId}`}>{item.productName}</Link>
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span
                              className="w-3 h-3 rounded-full border border-brand-graphite"
                              style={{ backgroundColor: item.colorHex }}
                            />
                            <span className="text-xs text-brand-smoke">
                              {item.colorName} &middot; {item.volume}L
                            </span>
                          </div>
                          <button
                            onClick={() => removeItem(item.productId, item.volume, item.colorName)}
                            className="flex items-center gap-1 text-xs text-brand-rust mt-2 hover:underline"
                          >
                            <Trash2 className="h-3 w-3" />
                            Remove
                          </button>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="col-span-1 md:col-span-3 flex justify-center">
                        <div className="flex items-center bg-brand-obsidian border border-brand-graphite rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.productId, item.volume, item.colorName, item.quantity - 1)}
                            className="p-2 text-brand-smoke hover:text-brand-parchment transition-colors"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-10 text-center text-brand-parchment font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.volume, item.colorName, item.quantity + 1)}
                            className="p-2 text-brand-smoke hover:text-brand-parchment transition-colors"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="col-span-1 md:col-span-3 text-right">
                        <p className="font-serif text-xl text-brand-gold">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                        <p className="text-[10px] text-brand-smoke mt-1">
                          {formatCurrency(item.price)} per unit
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Trust Badges */}
              <div className="grid sm:grid-cols-3 gap-6 pt-8">
                <div className="flex items-center gap-3 p-4 bg-brand-ink/50 rounded-lg border border-brand-graphite/50">
                  <ShieldCheck className="h-6 w-6 text-brand-gold" />
                  <div className="text-xs">
                    <p className="text-brand-parchment font-medium">Secure Payment</p>
                    <p className="text-brand-smoke">100% safe transactions</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-brand-ink/50 rounded-lg border border-brand-graphite/50">
                  <Truck className="h-6 w-6 text-brand-gold" />
                  <div className="text-xs">
                    <p className="text-brand-parchment font-medium">Fast Delivery</p>
                    <p className="text-brand-smoke">2-3 working days</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-brand-ink/50 rounded-lg border border-brand-graphite/50">
                  <RotateCcw className="h-6 w-6 text-brand-gold" />
                  <div className="text-xs">
                    <p className="text-brand-parchment font-medium">Easy Returns</p>
                    <p className="text-brand-smoke">30-day return policy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-brand-ink p-8 rounded-xl border border-brand-graphite sticky top-32">
                <h2 className="font-serif text-2xl text-brand-parchment mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-brand-smoke">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-brand-sage">
                      <span>Discount ({promoCode})</span>
                      <span>-{formatCurrency(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-brand-smoke">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
                  </div>
                  <div className="pt-4 border-t border-brand-graphite flex justify-between">
                    <span className="text-brand-parchment font-medium">Total</span>
                    <span className="text-2xl font-serif text-brand-gold">{formatCurrency(total)}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <Link
                    href="/checkout"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/products"
                    className="flex items-center justify-center w-full py-3 text-brand-smoke hover:text-brand-parchment transition-colors text-sm"
                  >
                    Continue Shopping
                  </Link>
                </div>

                {/* Promo Code */}
                <div className="mt-8 pt-8 border-t border-brand-graphite">
                  <p className="text-sm text-brand-smoke mb-3">Have a promo code?</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="flex-1 px-4 py-2 bg-brand-obsidian border border-brand-graphite rounded text-sm text-brand-parchment focus:outline-none focus:border-brand-gold"
                    />
                    <button className="px-4 py-2 border border-brand-graphite text-brand-parchment rounded text-sm hover:border-brand-smoke transition-colors">
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
