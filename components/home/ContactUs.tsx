'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle2 
} from 'lucide-react'
import { cn } from '@/lib/utils'

type FormData = {
  fullName: string
  email: string
  phone?: string
  subject: string
  message: string
}

const contactInfo = [
  { icon: MapPin, label: "Visit Us", value: "14 Independence Ave, Accra, Ghana" },
  { icon: Phone, label: "Call Us", value: "+233 30 123 4567" },
  { icon: Mail, label: "Email Us", value: "hello@kingspaint.com" },
  { icon: Clock, label: "Opening Hours", value: "Mon – Sat: 8am – 6pm\nSunday: Closed" },
]

export function ContactUs() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>()

  const onSubmit = (data: FormData) => {
    console.log(data)
    setIsSubmitted(true)
  }

  return (
    <section className="py-16 md:py-24 bg-brand-obsidian text-brand-parchment overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-medium uppercase tracking-[0.3em] text-brand-gold mb-4"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight whitespace-pre-line"
          >
            We&apos;d Love to Hear{"\n"}
            <span className="italic text-brand-gold">From You.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-brand-smoke max-w-lg leading-relaxed"
          >
            Whether you need advice on a project, a bulk quote, or just want to talk colour — our team is ready.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-sans text-sm text-brand-smoke ml-1">Full Name</label>
                      <input
                        {...register("fullName", { required: true })}
                        className="w-full px-4 py-3 bg-transparent border border-brand-graphite rounded-lg focus:border-brand-gold focus:bg-brand-ink/30 outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-sans text-sm text-brand-smoke ml-1">Email Address</label>
                      <input
                        {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                        className="w-full px-4 py-3 bg-transparent border border-brand-graphite rounded-lg focus:border-brand-gold focus:bg-brand-ink/30 outline-none transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-sans text-sm text-brand-smoke ml-1">Phone Number (Optional)</label>
                      <input
                        {...register("phone")}
                        type="tel"
                        className="w-full px-4 py-3 bg-transparent border border-brand-graphite rounded-lg focus:border-brand-gold focus:bg-brand-ink/30 outline-none transition-all"
                        placeholder="+233 XX XXX XXXX"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-sans text-sm text-brand-smoke ml-1">Subject</label>
                      <select
                        {...register("subject", { required: true })}
                        className="w-full px-4 py-3 bg-transparent border border-brand-graphite rounded-lg focus:border-brand-gold focus:bg-brand-ink/30 outline-none transition-all appearance-none"
                      >
                        <option value="General Enquiry">General Enquiry</option>
                        <option value="Bulk / Trade Order">Bulk / Trade Order</option>
                        <option value="Colour Consultation">Colour Consultation</option>
                        <option value="Delivery Query">Delivery Query</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-sans text-sm text-brand-smoke ml-1">Message</label>
                    <textarea
                      {...register("message", { required: true })}
                      rows={4}
                      className="w-full px-4 py-3 bg-transparent border border-brand-graphite rounded-lg focus:border-brand-gold focus:bg-brand-ink/30 outline-none transition-all resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-gold text-brand-obsidian font-bold uppercase tracking-widest text-xs rounded hover:bg-brand-gold-light transition-colors flex items-center justify-center gap-2 shadow-lg"
                  >
                    Send Message
                    <Send className="h-4 w-4" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle2 className="h-16 w-16 text-brand-gold mb-6" />
                  <h3 className="font-serif text-2xl text-brand-parchment mb-2">Message Sent!</h3>
                  <p className="text-brand-smoke max-w-xs">
                    Thank you for reaching out. We&apos;ll be in touch within 24 hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right - Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-10"
          >
            <div className="space-y-8">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex gap-6 pb-6 border-b border-brand-graphite/30 last:border-0 last:pb-0">
                  <div className="flex-shrink-0 w-12 h-12 bg-brand-ink rounded-full flex items-center justify-center border border-brand-graphite/50">
                    <info.icon className="h-5 w-5 text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-brand-gold mb-1">
                      {info.label}
                    </p>
                    <p className="text-brand-parchment font-sans whitespace-pre-line leading-relaxed">
                      {info.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="relative h-48 bg-brand-graphite rounded-xl flex items-center justify-center overflow-hidden group">
              <div className="absolute inset-0 bg-brand-ink/20 group-hover:bg-transparent transition-colors" />
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative z-10 flex items-center gap-2 text-brand-gold font-medium hover:underline"
              >
                📍 Find us on Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
