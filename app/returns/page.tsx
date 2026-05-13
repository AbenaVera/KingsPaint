'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react'

export default function ReturnsPage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="bg-brand-obsidian min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-6xl text-brand-parchment mb-12">
            Returns & <span className="italic text-brand-gold">Refunds</span>
          </h1>
          
          <div className="max-w-3xl space-y-12">
            <section className="space-y-6">
              <h2 className="text-2xl font-serif text-brand-parchment flex items-center gap-3">
                <RotateCcw className="h-7 w-7 text-brand-gold" />
                Our 30-Day Policy
              </h2>
              <p className="text-brand-smoke leading-relaxed">
                We want you to be completely satisfied with your purchase. If you change your mind, 
                you can return unopened and undamaged paint tins within 30 days of purchase for 
                a full refund or exchange.
              </p>
            </section>

            <section className="p-8 bg-brand-ink rounded-2xl border border-brand-graphite">
              <h2 className="text-xl font-serif text-brand-parchment mb-6 flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-brand-rust" />
                What cannot be returned?
              </h2>
              <ul className="space-y-4 text-brand-smoke">
                <li className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-gold flex-shrink-0" />
                  <span>Custom-mixed colours or bespoke formulations.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-gold flex-shrink-0" />
                  <span>Tins that have been opened or have broken seals.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-gold flex-shrink-0" />
                  <span>Products purchased more than 30 days ago.</span>
                </li>
              </ul>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-serif text-brand-parchment">How to return</h2>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { step: '1', title: 'Contact Us', desc: 'Email hello@kingspaint.com with your order number.' },
                  { step: '2', title: 'Pack Safely', desc: 'Ensure the tins are securely packed to prevent leaking.' },
                  { step: '3', title: 'Ship Back', desc: 'Send to our North Kaneshie warehouse or drop off.' },
                ].map((item) => (
                  <div key={item.step} className="space-y-3">
                    <div className="w-8 h-8 rounded-full bg-brand-gold text-brand-obsidian flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    <h3 className="text-brand-parchment font-medium">{item.title}</h3>
                    <p className="text-xs text-brand-smoke leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
