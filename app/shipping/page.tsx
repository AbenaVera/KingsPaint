'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { Truck, Clock, Globe, ShieldCheck } from 'lucide-react'

export default function ShippingPage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="bg-brand-obsidian min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-6xl text-brand-parchment mb-12">
            Shipping & <span className="italic text-brand-gold">Delivery</span>
          </h1>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <section>
                <h2 className="text-xl font-serif text-brand-parchment mb-4 flex items-center gap-3">
                  <Clock className="h-6 w-6 text-brand-gold" />
                  Delivery Times
                </h2>
                <div className="space-y-4 text-brand-smoke">
                  <p><strong>Accra & Tema:</strong> 1-2 working days</p>
                  <p><strong>Kumasi & Takoradi:</strong> 2-3 working days</p>
                  <p><strong>Other Regions:</strong> 3-5 working days</p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-serif text-brand-parchment mb-4 flex items-center gap-3">
                  <Truck className="h-6 w-6 text-brand-gold" />
                  Delivery Costs
                </h2>
                <div className="space-y-4 text-brand-smoke">
                  <p><strong>Orders over GHS 200:</strong> FREE</p>
                  <p><strong>Orders under GHS 200:</strong> GHS 15 (Flat rate)</p>
                </div>
              </section>
            </div>

            <div className="bg-brand-ink p-8 rounded-2xl border border-brand-graphite">
              <h2 className="text-xl font-serif text-brand-parchment mb-6">Delivery FAQ</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-brand-parchment font-medium mb-2">Can I collect my order?</h3>
                  <p className="text-sm text-brand-smoke">Yes, you can collect your order from our North Kaneshie warehouse for free. Select &quot;Local Pickup&quot; at checkout.</p>
                </div>
                <div>
                  <h3 className="text-brand-parchment font-medium mb-2">Do you ship internationally?</h3>
                  <p className="text-sm text-brand-smoke">Currently, we only ship within Ghana. For international inquiries, please contact our export department.</p>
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
