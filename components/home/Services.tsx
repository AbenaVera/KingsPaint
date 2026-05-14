'use client'

import { motion } from 'framer-motion'
import { 
  Paintbrush, 
  Truck, 
  Calculator, 
  ShieldCheck, 
  Users, 
  Headphones 
} from 'lucide-react'
import { cn } from '@/lib/utils'

const services = [
  {
    icon: Paintbrush,
    title: "Colour Consultation",
    description: "Our experts help you find the perfect palette for any space — residential or commercial."
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "Fast, reliable delivery across all regions of Ghana. Bulk orders welcome."
  },
  {
    icon: Calculator,
    title: "Coverage Calculator",
    description: "Tell us your room dimensions and we'll tell you exactly how much paint you need."
  },
  {
    icon: ShieldCheck,
    title: "Quality Guarantee",
    description: "Every product is tested for Ghana's climate. We back our paints with a satisfaction promise."
  },
  {
    icon: Users,
    title: "Trade & Contractor Program",
    description: "Dedicated pricing, priority fulfilment and account management for trade professionals."
  },
  {
    icon: Headphones,
    title: "After-Sales Support",
    description: "Got a question after purchase? Our team is available 6 days a week to help."
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function Services() {
  return (
    <section className="py-16 md:py-24 bg-brand-obsidian text-brand-parchment border-t border-brand-graphite overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-medium uppercase tracking-[0.3em] text-brand-gold mb-4"
          >
            What We Offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-brand-parchment mb-6"
          >
            More Than <span className="italic">Just Paint</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-brand-smoke max-w-lg leading-relaxed"
          >
            From colour consultation to nationwide delivery — we support every step of your project.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ 
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                borderLeft: "4px solid var(--brand-gold)",
                paddingLeft: "28px" // Adjust for border-l-4 to keep content stable
              }}
              className="group p-8 bg-brand-ink/50 border border-brand-graphite rounded-xl transition-all duration-300 cursor-default"
            >
              <service.icon className="h-8 w-8 text-brand-gold mb-6" strokeWidth={1.5} />
              <h3 className="font-serif text-xl text-brand-parchment mb-3 transition-colors group-hover:text-brand-gold">
                {service.title}
              </h3>
              <p className="font-sans text-sm text-brand-smoke leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
