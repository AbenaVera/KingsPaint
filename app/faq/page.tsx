'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { ChevronDown, Search, Truck, RotateCcw, ShieldCheck, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    category: 'Ordering & Delivery',
    questions: [
      {
        q: 'How long does delivery take?',
        a: 'Standard delivery in Accra takes 1-2 working days. Deliveries to other regions in Ghana typically take 3-5 working days.',
      },
      {
        q: 'Do you offer free shipping?',
        a: 'Yes! We offer free delivery on all orders over GHS 200 within Ghana.',
      },
      {
        q: 'Can I track my order?',
        a: 'Once your order is dispatched, you will receive a tracking link via email and SMS to monitor your delivery.',
      },
    ],
  },
  {
    category: 'Products & Application',
    questions: [
      {
        q: 'How much paint do I need?',
        a: 'You can use our Coverage Calculator tool to get an accurate estimate. Generally, 1 litre covers about 10-12m² for one coat.',
      },
      {
        q: 'Do I need a primer?',
        a: 'We recommend using a primer on new surfaces, highly porous walls, or when making a significant colour change for best results.',
      },
      {
        q: 'Is Kings Paint low VOC?',
        a: 'Yes, all our interior paints are formulated to be low-VOC, ensuring better air quality and a healthier environment for your home.',
      },
    ],
  },
  {
    category: 'Returns & Refunds',
    questions: [
      {
        q: 'What is your return policy?',
        a: 'We accept returns for unopened and undamaged paint tins within 30 days of purchase. Please note that custom-mixed colours cannot be returned.',
      },
      {
        q: 'How do I start a return?',
        a: 'Contact our support team at hello@kingspaint.com with your order number and reason for return.',
      },
    ],
  },
]

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (q: string) => {
    setOpenItems(prev => 
      prev.includes(q) ? prev.filter(i => i !== q) : [...prev, q]
    )
  }

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="bg-brand-obsidian min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-serif text-4xl md:text-6xl text-brand-parchment mb-6">
              How can we <span className="italic text-brand-gold">help?</span>
            </h1>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-smoke" />
              <input
                type="text"
                placeholder="Search for questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-brand-ink border border-brand-graphite rounded-full text-brand-parchment focus:border-brand-gold outline-none transition-all"
              />
            </div>
          </div>

          {/* Support Cards */}
          <div className="grid sm:grid-cols-3 gap-6 mb-20">
            <div className="p-8 bg-brand-ink rounded-2xl border border-brand-graphite text-center hover:border-brand-gold/30 transition-colors">
              <Truck className="h-8 w-8 text-brand-gold mx-auto mb-4" />
              <h3 className="text-brand-parchment font-medium mb-2">Shipping Info</h3>
              <p className="text-sm text-brand-smoke">Learn about delivery times and costs across Ghana.</p>
            </div>
            <div className="p-8 bg-brand-ink rounded-2xl border border-brand-graphite text-center hover:border-brand-gold/30 transition-colors">
              <RotateCcw className="h-8 w-8 text-brand-gold mx-auto mb-4" />
              <h3 className="text-brand-parchment font-medium mb-2">Returns</h3>
              <p className="text-sm text-brand-smoke">Our 30-day return policy for peace of mind.</p>
            </div>
            <div className="p-8 bg-brand-ink rounded-2xl border border-brand-graphite text-center hover:border-brand-gold/30 transition-colors">
              <Mail className="h-8 w-8 text-brand-gold mx-auto mb-4" />
              <h3 className="text-brand-parchment font-medium mb-2">Contact Support</h3>
              <p className="text-sm text-brand-smoke">Still have questions? Our team is here to help.</p>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto space-y-12">
            {faqs.map((category) => (
              <div key={category.category}>
                <h2 className="text-xs uppercase tracking-widest text-brand-gold mb-6">{category.category}</h2>
                <div className="space-y-4">
                  {category.questions.map((item) => (
                    <div 
                      key={item.q}
                      className="border border-brand-graphite rounded-xl overflow-hidden bg-brand-ink/30"
                    >
                      <button
                        onClick={() => toggleItem(item.q)}
                        className="w-full flex items-center justify-between p-6 text-left hover:bg-brand-ink transition-colors"
                      >
                        <span className="text-brand-parchment font-medium">{item.q}</span>
                        <ChevronDown className={cn(
                          "h-5 w-5 text-brand-smoke transition-transform duration-300",
                          openItems.includes(item.q) && "rotate-180"
                        )} />
                      </button>
                      <AnimatePresence>
                        {openItems.includes(item.q) && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="px-6 pb-6 text-brand-smoke text-sm leading-relaxed border-t border-brand-graphite/50 pt-4">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Contact CTA */}
          <div className="mt-20 p-12 bg-brand-gold rounded-2xl text-center">
            <h2 className="font-serif text-3xl text-brand-obsidian mb-4">Didn&apos;t find what you were looking for?</h2>
            <p className="text-brand-obsidian/80 mb-8 max-w-md mx-auto">
              Our support team is available Monday to Friday, 8am to 5pm GMT.
            </p>
            <a 
              href="mailto:hello@kingspaint.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-obsidian text-brand-parchment font-medium rounded hover:bg-brand-ink transition-colors"
            >
              <Mail className="h-5 w-5" />
              Email Us
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
