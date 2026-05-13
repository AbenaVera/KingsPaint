'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronLeft, Lock, CreditCard, Smartphone, CheckCircle2, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { formatCurrency } from '@/lib/utils'
import { Logo } from '@/components/layout/Logo'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getSubtotal, getTotal, clearCart } = useCartStore()
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState<'shipping' | 'payment'>('shipping')

  const subtotal = getSubtotal()
  const total = getTotal()
  const shipping = subtotal > 200 ? 0 : 15

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      toast.success('Order Placed Successfully!', {
        description: 'Thank you for choosing Kings Paint. Check your email for confirmation.',
      })
      clearCart()
      router.push('/')
    }, 2000)
  }

  if (items.length === 0) {
    return (
      <div className="bg-brand-obsidian min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-brand-parchment text-2xl mb-4 font-serif">Your cart is empty</h1>
          <Link href="/products" className="text-brand-gold hover:underline">Return to Shop</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-brand-obsidian min-h-screen">
      {/* Header */}
      <header className="border-b border-brand-graphite py-6 bg-brand-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Logo width={140} height={35} className="h-8" priority />
          </Link>
          <div className="flex items-center gap-2 text-brand-smoke text-sm">
            <Lock className="h-4 w-4" />
            Secure Checkout
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Main Checkout Form */}
          <div className="lg:col-span-8">
            <Link 
              href="/cart" 
              className="flex items-center gap-2 text-brand-smoke hover:text-brand-parchment transition-colors mb-8 text-sm group"
            >
              <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Cart
            </Link>

            {/* Steps Indicator */}
            <div className="flex items-center gap-4 mb-10">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                  step === 'shipping' ? "bg-brand-gold text-brand-obsidian" : "bg-brand-sage text-brand-obsidian"
                )}>
                  {step === 'payment' ? <CheckCircle2 className="h-5 w-5" /> : "1"}
                </div>
                <span className={cn("text-sm font-medium", step === 'shipping' ? "text-brand-parchment" : "text-brand-smoke")}>Shipping</span>
              </div>
              <div className="h-px w-12 bg-brand-graphite" />
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors border",
                  step === 'payment' ? "bg-brand-gold text-brand-obsidian border-brand-gold" : "bg-brand-obsidian text-brand-smoke border-brand-graphite"
                )}>
                  2
                </div>
                <span className={cn("text-sm font-medium", step === 'payment' ? "text-brand-parchment" : "text-brand-smoke")}>Payment</span>
              </div>
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-8">
              {step === 'shipping' ? (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <h2 className="font-serif text-2xl text-brand-parchment">Shipping Information</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm text-brand-smoke">First Name</label>
                      <input required type="text" className="w-full px-4 py-3 bg-brand-ink border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none" placeholder="Abena" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-brand-smoke">Last Name</label>
                      <input required type="text" className="w-full px-4 py-3 bg-brand-ink border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none" placeholder="Vera" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-brand-smoke">Email Address</label>
                    <input required type="email" className="w-full px-4 py-3 bg-brand-ink border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none" placeholder="Veramensah2004@gmail.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-brand-smoke">Phone Number</label>
                    <input required type="tel" className="w-full px-4 py-3 bg-brand-ink border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none" placeholder="+233 24 123 4567" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-brand-smoke">Street Address</label>
                    <input required type="text" className="w-full px-4 py-3 bg-brand-ink border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none" placeholder="No. 15 Sunflower Street, East Legon" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm text-brand-smoke">City</label>
                      <input required type="text" className="w-full px-4 py-3 bg-brand-ink border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none" placeholder="Accra" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-brand-smoke">Region</label>
                      <select className="w-full px-4 py-3 bg-brand-ink border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none appearance-none">
                        <option>Greater Accra</option>
                        <option>Ashanti</option>
                        <option>Central</option>
                        <option>Eastern</option>
                        <option>Western</option>
                      </select>
                    </div>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => setStep('payment')}
                    className="w-full py-4 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors flex items-center justify-center gap-2"
                  >
                    Continue to Payment
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <h2 className="font-serif text-2xl text-brand-parchment">Payment Method</h2>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="relative flex items-center gap-4 p-4 bg-brand-ink border border-brand-gold rounded-xl cursor-pointer">
                      <input type="radio" name="payment" defaultChecked className="accent-brand-gold" />
                      <div className="flex items-center gap-3">
                        <CreditCard className="h-5 w-5 text-brand-gold" />
                        <span className="text-brand-parchment font-medium">Card</span>
                      </div>
                    </label>
                    <label className="relative flex items-center gap-4 p-4 bg-brand-ink border border-brand-graphite rounded-xl cursor-pointer hover:border-brand-smoke transition-colors">
                      <input type="radio" name="payment" className="accent-brand-gold" />
                      <div className="flex items-center gap-3">
                        <Smartphone className="h-5 w-5 text-brand-gold" />
                        <span className="text-brand-parchment font-medium">MoMo</span>
                      </div>
                    </label>
                  </div>

                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <label className="text-sm text-brand-smoke">Card Number</label>
                      <input required type="text" className="w-full px-4 py-3 bg-brand-ink border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none" placeholder="XXXX XXXX XXXX XXXX" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm text-brand-smoke">Expiry Date</label>
                        <input required type="text" className="w-full px-4 py-3 bg-brand-ink border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none" placeholder="MM / YY" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-brand-smoke">CVV</label>
                        <input required type="text" className="w-full px-4 py-3 bg-brand-ink border border-brand-graphite rounded text-brand-parchment focus:border-brand-gold outline-none" placeholder="XXX" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-6">
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full py-4 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? 'Processing...' : `Pay ${formatCurrency(total)}`}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('shipping')}
                      className="w-full py-3 text-brand-smoke hover:text-brand-parchment transition-colors text-sm"
                    >
                      Return to Shipping
                    </button>
                  </div>
                </motion.div>
              )}
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-brand-ink p-8 rounded-xl border border-brand-graphite sticky top-8">
              <h2 className="font-serif text-xl text-brand-parchment mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.volume}`} className="flex gap-4">
                    <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
                      <Image src={item.image} alt={item.productName} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm text-brand-parchment font-medium truncate">{item.productName}</h4>
                      <p className="text-xs text-brand-smoke">{item.quantity}x {item.volume}L &middot; {item.colorName}</p>
                      <p className="text-sm text-brand-gold mt-1">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-brand-graphite text-sm">
                <div className="flex justify-between text-brand-smoke">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-brand-smoke">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
                </div>
                <div className="flex justify-between text-brand-parchment font-medium text-lg pt-3 border-t border-brand-graphite">
                  <span>Total</span>
                  <span className="text-brand-gold font-serif">{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-brand-obsidian/50 rounded-lg border border-brand-graphite/50 flex gap-3">
                <ShieldCheck className="h-5 w-5 text-brand-gold shrink-0" />
                <p className="text-[10px] text-brand-smoke leading-relaxed">
                  Your data is encrypted and secure. By placing an order, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ')
}

import { ShieldCheck } from 'lucide-react'
