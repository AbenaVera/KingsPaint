'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const paymentMethods = [
  { name: "Visa", color: "#1A1F71", textColor: "#FFFFFF" },
  { name: "Mastercard", color: "#EB001B", textColor: "#FFFFFF" },
  { name: "MTN MoMo", color: "#FFCC00", textColor: "#1A1A1A" },
  { name: "Vodafone Cash", color: "#E60000", textColor: "#FFFFFF" },
  { name: "AirtelTigo", color: "#E40000", textColor: "#FFFFFF" },
  { name: "Bank Transfer", color: "#2C2C2C", textColor: "#FFFFFF" },
]

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.06,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4 },
  },
}

export function PaymentMethods() {
  return (
    <section className="py-12 md:py-16 bg-brand-ink border-y border-brand-graphite overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 mb-10"
        >
          {/* Left Side - Text */}
          <div className="max-w-md">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-gold mb-3 block">
              Secure Checkout
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-brand-parchment mb-3">
              Multiple Ways to Pay
            </h2>
            <p className="font-sans text-sm text-brand-smoke">
              All transactions are encrypted and secured. Pay your way.
            </p>
          </div>

          {/* Right Side - Payment Pills */}
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {paymentMethods.map((method) => (
              <motion.div
                key={method.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="rounded-full px-5 py-2 flex items-center justify-center cursor-default shadow-sm"
                style={{ backgroundColor: method.color }}
              >
                <span 
                  className="font-sans text-sm font-bold tracking-tight"
                  style={{ color: method.textColor }}
                >
                  {method.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Security Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="pt-8 border-t border-brand-graphite/30 text-center"
        >
          <p className="font-sans text-[10px] md:text-xs text-brand-smoke tracking-wide">
            🔒 256-bit SSL encryption · PCI-DSS compliant · No card details stored
          </p>
        </motion.div>
      </div>
    </section>
  )
}
