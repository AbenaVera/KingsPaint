'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { formatCurrency } from '@/lib/utils'
import { slideFromRight, fadeIn } from '@/lib/motion'

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    promoCode,
    discount,
    getSubtotal,
    getTotal,
  } = useCartStore()

  const subtotal = getSubtotal()
  const total = getTotal()
  const shipping = subtotal > 200 ? 0 : 15
  const discountAmount = (subtotal * discount) / 100

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            {...fadeIn}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-brand-obsidian border-l border-brand-graphite flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-brand-graphite">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-brand-gold" />
                <h2 className="font-serif text-xl text-brand-parchment">Your Cart</h2>
                <span className="text-sm text-brand-smoke">({items.length} items)</span>
              </div>
              <button
                onClick={closeCart}
                className="p-2 text-brand-smoke hover:text-brand-parchment transition-colors"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-24 h-24 mb-6 rounded-full bg-brand-ink flex items-center justify-center">
                    <ShoppingBag className="h-10 w-10 text-brand-smoke" />
                  </div>
                  <h3 className="font-serif text-xl text-brand-parchment mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-sm text-brand-smoke mb-6">
                    Explore our collections and find the perfect paint for your project.
                  </p>
                  <button
                    onClick={closeCart}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors"
                  >
                    Continue Shopping
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => (
                      <motion.li
                        key={`${item.productId}-${item.volume}-${item.colorName}`}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-4 p-4 bg-brand-ink rounded-lg"
                      >
                        <div className="relative w-20 h-20 rounded overflow-hidden bg-brand-graphite flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.productName}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-brand-parchment text-sm truncate">
                            {item.productName}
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

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-1 bg-brand-graphite rounded">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.volume,
                                    item.colorName,
                                    item.quantity - 1
                                  )
                                }
                                className="p-1.5 text-brand-smoke hover:text-brand-parchment transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-8 text-center text-sm text-brand-parchment">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.volume,
                                    item.colorName,
                                    item.quantity + 1
                                  )
                                }
                                className="p-1.5 text-brand-smoke hover:text-brand-parchment transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="text-sm font-medium text-brand-gold">
                              {formatCurrency(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() =>
                            removeItem(item.productId, item.volume, item.colorName)
                          }
                          className="p-1 text-brand-smoke hover:text-brand-rust transition-colors self-start"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-brand-graphite px-6 py-5 space-y-4">
                <div className="space-y-2 text-sm">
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
                  <div className="flex justify-between text-brand-parchment font-medium pt-2 border-t border-brand-graphite">
                    <span>Total</span>
                    <motion.span
                      key={total}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {formatCurrency(total)}
                    </motion.span>
                  </div>
                </div>

                {subtotal < 200 && (
                  <p className="text-xs text-brand-smoke text-center">
                    Add {formatCurrency(200 - subtotal)} more for free shipping
                  </p>
                )}

                <div className="grid gap-2">
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="flex items-center justify-center w-full py-3 text-brand-parchment border border-brand-graphite rounded hover:border-brand-smoke transition-colors"
                  >
                    View Full Cart
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
