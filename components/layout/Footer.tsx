import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube, CreditCard, Smartphone } from 'lucide-react'
import { Logo } from './Logo'

const footerLinks = {
  collections: [
    { href: '/collections/interior', label: 'Interior' },
    { href: '/collections/exterior', label: 'Exterior' },
    { href: '/collections/industrial', label: 'Industrial' },
    { href: '/collections/waterproof', label: 'Waterproof' },
    { href: '/collections/decorative', label: 'Decorative' },
  ],
  support: [
    { href: '/faq', label: 'FAQ' },
    { href: '/shipping', label: 'Shipping & Delivery' },
    { href: '/returns', label: 'Returns' },
    { href: '/coverage-calculator', label: 'Coverage Calculator' },
    { href: '/colour-consultation', label: 'Colour Consultation' },
  ],
  company: [
    { href: '/about', label: 'Our Story' },
    { href: '/trade', label: 'Trade Account' },
    { href: '/admin', label: 'Admin Dashboard' },
    { href: '/careers', label: 'Careers' },
    { href: '/sustainability', label: 'Sustainability' },
  ],
}

const socialLinks = [
  { href: 'https://facebook.com', icon: Facebook, label: 'Facebook' },
  { href: 'https://instagram.com', icon: Instagram, label: 'Instagram' },
  { href: 'https://twitter.com', icon: Twitter, label: 'Twitter' },
  { href: 'https://youtube.com', icon: Youtube, label: 'YouTube' },
]

export function Footer() {
  return (
    <footer className="bg-brand-ink border-t border-brand-graphite">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <Logo width={180} height={50} className="h-12" />
            </Link>
            <p className="text-sm text-brand-smoke leading-relaxed mb-6">
              Premium quality paints and coatings, crafted in Ghana since 2008. 
              Trusted by homeowners and professionals alike.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-brand-smoke hover:text-brand-gold transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest text-brand-ash mb-6">
              Collections
            </h3>
            <ul className="space-y-3">
              {footerLinks.collections.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-smoke hover:text-brand-parchment transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest text-brand-ash mb-6">
              Support
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-smoke hover:text-brand-parchment transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest text-brand-ash mb-6">
              Contact
            </h3>
            <address className="not-italic text-sm text-brand-smoke space-y-3">
              <p>23 Industrial Area</p>
              <p>North Kaneshie, Accra</p>
              <p>Ghana</p>
              <p className="pt-2">
                <a href="tel:+233302123456" className="hover:text-brand-parchment transition-colors">
                  +233 30 212 3456
                </a>
              </p>
              <p>
                <a href="mailto:hello@kingspaint.com" className="hover:text-brand-parchment transition-colors">
                  hello@kingspaint.com
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-brand-graphite flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-smoke">
            &copy; {new Date().getFullYear()} Kings Paint. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <span className="text-xs text-brand-smoke">Payment methods:</span>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-2 py-1 bg-brand-graphite/50 rounded text-brand-ash">
                <CreditCard className="h-4 w-4" />
                <span className="text-xs">Visa</span>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 bg-brand-graphite/50 rounded text-brand-ash">
                <CreditCard className="h-4 w-4" />
                <span className="text-xs">Mastercard</span>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 bg-brand-graphite/50 rounded text-brand-ash">
                <Smartphone className="h-4 w-4" />
                <span className="text-xs">MoMo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
