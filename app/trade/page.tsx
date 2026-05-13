'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { fadeUp, viewportOnce } from '@/lib/motion'
import { Briefcase, Percent, Truck, Headphones, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'

const benefits = [
  {
    icon: Percent,
    title: 'Exclusive Pricing',
    description: 'Access professional-only rates and volume discounts on our entire range of products.',
  },
  {
    icon: Truck,
    title: 'Priority Delivery',
    description: 'Get your materials when you need them with our dedicated trade delivery service.',
  },
  {
    icon: Headphones,
    title: 'Technical Support',
    description: 'Direct access to our technical experts for project specifications and site visits.',
  },
  {
    icon: Briefcase,
    title: 'Business Tools',
    description: 'Manage projects, view invoices, and order history through your dedicated dashboard.',
  },
]

export default function TradePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      toast.success('Application Received', {
        description: "We'll review your details and get back to you within 24 hours.",
      })
      ;(e.target as HTMLFormElement).reset()
    }, 1500)
  }

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="bg-brand-obsidian min-h-screen pt-24 pb-20">
        {/* Hero Section */}
        <section className="py-20 md:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial="initial"
                animate="animate"
                className="space-y-8"
              >
                <div>
                  <motion.p
                    variants={fadeUp}
                    className="text-xs uppercase tracking-widest text-brand-gold mb-6"
                  >
                    Partnerships
                  </motion.p>
                  <motion.h1
                    variants={fadeUp}
                    className="font-serif text-5xl md:text-6xl text-brand-parchment leading-tight"
                  >
                    Built for <br />
                    <span className="italic text-brand-gold">Professionals</span>
                  </motion.h1>
                </div>

                <motion.p
                  variants={fadeUp}
                  className="text-brand-smoke text-lg leading-relaxed max-w-xl"
                >
                  Join the Kings Paint Trade Program and unlock a world of benefits designed 
                  to help your business grow. From architects to contractors, we support 
                  those who build Ghana.
                </motion.p>

                <motion.div variants={fadeUp} className="space-y-4">
                  {[
                    'Volume-based trade discounts',
                    'Dedicated account management',
                    'Free technical site surveys',
                    'Custom colour matching services',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-brand-parchment">
                      <CheckCircle2 className="h-5 w-5 text-brand-gold" />
                      <span>{item}</span>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Application Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-brand-ink p-8 md:p-10 rounded-2xl border border-brand-graphite"
              >
                <h2 className="font-serif text-2xl text-brand-parchment mb-6">Apply for a Trade Account</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm text-brand-smoke ml-1">Full Name</label>
                      <input
                        required
                        type="text"
                        className="w-full px-4 py-3 bg-brand-obsidian border border-brand-graphite rounded text-brand-parchment focus:outline-none focus:border-brand-gold transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-brand-smoke ml-1">Business Name</label>
                      <input
                        required
                        type="text"
                        className="w-full px-4 py-3 bg-brand-obsidian border border-brand-graphite rounded text-brand-parchment focus:outline-none focus:border-brand-gold transition-colors"
                        placeholder="Doe Construction Ltd"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm text-brand-smoke ml-1">Email Address</label>
                    <input
                      required
                      type="email"
                      className="w-full px-4 py-3 bg-brand-obsidian border border-brand-graphite rounded text-brand-parchment focus:outline-none focus:border-brand-gold transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-brand-smoke ml-1">Phone Number</label>
                    <input
                      required
                      type="tel"
                      className="w-full px-4 py-3 bg-brand-obsidian border border-brand-graphite rounded text-brand-parchment focus:outline-none focus:border-brand-gold transition-colors"
                      placeholder="+233 XX XXX XXXX"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-brand-smoke ml-1">Business Type</label>
                    <select
                      className="w-full px-4 py-3 bg-brand-obsidian border border-brand-graphite rounded text-brand-parchment focus:outline-none focus:border-brand-gold transition-colors appearance-none"
                    >
                      <option>Painter / Decorator</option>
                      <option>General Contractor</option>
                      <option>Architect / Designer</option>
                      <option>Property Developer</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="pt-4">
                    <button
                      disabled={isSubmitting}
                      className="w-full py-4 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors disabled:opacity-50"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </div>
                  <p className="text-xs text-brand-smoke text-center mt-4">
                    By submitting, you agree to our Trade Terms & Conditions.
                  </p>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-20 bg-brand-ink border-y border-brand-graphite">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl text-brand-parchment mb-4">Why Partner With Us?</h2>
              <p className="text-brand-smoke max-w-xl mx-auto">
                We provide the tools and support you need to deliver excellence to your clients.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ delay: index * 0.1 }}
                  className="p-8 bg-brand-obsidian border border-brand-graphite rounded-lg"
                >
                  <benefit.icon className="h-8 w-8 text-brand-gold mb-6" />
                  <h3 className="font-serif text-xl text-brand-parchment mb-4">{benefit.title}</h3>
                  <p className="text-sm text-brand-smoke leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
