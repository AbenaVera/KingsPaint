'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { fadeUp, viewportOnce } from '@/lib/motion'
import { Shield, Droplets, Leaf, Users } from 'lucide-react'

const values = [
  {
    icon: Shield,
    title: 'Uncompromising Quality',
    description: 'We use the finest raw materials to ensure every tin of Kings Paint delivers exceptional coverage and durability.',
  },
  {
    icon: Droplets,
    title: 'Tropical Formulation',
    description: 'Our paints are specifically engineered to withstand the unique humidity and temperature challenges of West Africa.',
  },
  {
    icon: Leaf,
    title: 'Eco-Conscious',
    description: 'We prioritize low-VOC and water-based formulations to ensure a healthier environment for your family and our planet.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'Proudly Ghanaian, we support local artisans and professionals through training and trade partnerships.',
  },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="bg-brand-obsidian min-h-screen pt-24">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs uppercase tracking-widest text-brand-gold mb-6"
              >
                Our Story
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-serif text-5xl md:text-7xl text-brand-parchment mb-8"
              >
                The Art of <br />
                <span className="italic text-brand-gold">Excellence</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-brand-smoke leading-relaxed"
              >
                Founded in 2008 in the heart of Accra, Kings Paint was born from a simple vision: 
                to create premium quality coatings that celebrate the beauty of Ghana while 
                standing up to its climate.
              </motion.p>
            </div>
          </div>

          {/* Decorative background element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-3xl -z-10" />
        </section>

        {/* Heritage Section */}
        <section className="py-20 border-t border-brand-graphite">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                className="relative aspect-[4/5] rounded-lg overflow-hidden"
              >
                <Image
                  src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80"
                  alt="Kings Paint factory"
                  fill
                  className="object-cover"
                />
              </motion.div>

              <div className="space-y-8">
                <motion.div
                  initial="initial"
                  whileInView="animate"
                  viewport={viewportOnce}
                  className="space-y-6"
                >
                  <motion.h2 variants={fadeUp} className="font-serif text-4xl text-brand-parchment">
                    A Legacy of <span className="italic text-brand-gold">Innovation</span>
                  </motion.h2>
                  <motion.p variants={fadeUp} className="text-brand-smoke leading-relaxed">
                    Over the past 15 years, we have evolved from a small local manufacturer into 
                    a leading name in the industry. Our journey has been defined by a continuous 
                    pursuit of better formulations, more vibrant pigments, and sustainable 
                    manufacturing processes.
                  </motion.p>
                  <motion.p variants={fadeUp} className="text-brand-smoke leading-relaxed">
                    Today, Kings Paint is used in some of the most prestigious developments in 
                    West Africa, yet we remain a family-owned business at heart, dedicated to 
                    every customer who chooses to bring our colours into their home.
                  </motion.p>
                </motion.div>

                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-brand-graphite">
                  <div>
                    <p className="font-serif text-4xl text-brand-gold">15+</p>
                    <p className="text-sm text-brand-smoke mt-1">Years in Ghana</p>
                  </div>
                  <div>
                    <p className="font-serif text-4xl text-brand-gold">500k+</p>
                    <p className="text-sm text-brand-smoke mt-1">Litres Produced</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-brand-ink">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl text-brand-parchment mb-4">Our Values</h2>
              <p className="text-brand-smoke max-w-xl mx-auto">
                The principles that guide every decision we make, from the laboratory to the showroom.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ delay: index * 0.1 }}
                  className="p-8 bg-brand-obsidian border border-brand-graphite rounded-lg hover:border-brand-gold/30 transition-colors"
                >
                  <value.icon className="h-8 w-8 text-brand-gold mb-6" />
                  <h3 className="font-serif text-xl text-brand-parchment mb-4">{value.title}</h3>
                  <p className="text-sm text-brand-smoke leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="bg-brand-gold rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
              <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="font-serif text-4xl md:text-5xl text-brand-obsidian mb-8">
                  Experience the <span className="italic">Kings</span> Difference
                </h2>
                <p className="text-brand-obsidian/80 text-lg mb-10">
                  Join thousands of satisfied homeowners and professionals who trust Kings Paint 
                  for their most important projects.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="/products"
                    className="px-8 py-4 bg-brand-obsidian text-brand-parchment font-medium rounded hover:bg-brand-ink transition-colors"
                  >
                    Browse Collections
                  </a>
                  <a
                    href="/trade"
                    className="px-8 py-4 border-2 border-brand-obsidian text-brand-obsidian font-medium rounded hover:bg-brand-obsidian hover:text-brand-parchment transition-colors"
                  >
                    Trade Account
                  </a>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-brand-obsidian/5 rounded-full blur-3xl" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
