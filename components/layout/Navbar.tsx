'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { ThemeToggle } from './ThemeToggle'
import { Logo } from './Logo'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/products', label: 'Products' },
  { href: '/collections/interior', label: 'Collections' },
  { href: '/about', label: 'About' },
  { href: '/trade', label: 'Trade' },
  { href: '/admin', label: 'Admin' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { openCart, getItemCount } = useCartStore()
  const itemCount = getItemCount()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-brand-obsidian/95 backdrop-blur-md border-b border-brand-graphite'
            : 'bg-transparent'
        )}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Logo priority />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative text-sm font-medium text-brand-parchment/80 hover:text-brand-gold transition-colors"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-brand-gold transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <ThemeToggle className="hidden sm:flex" />
              
              <button
                className="p-2 text-brand-parchment/80 hover:text-brand-gold transition-colors"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              <button
                onClick={openCart}
                className="relative p-2 text-brand-parchment/80 hover:text-brand-gold transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-xs font-medium text-brand-obsidian"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </button>

              <Link
                href="/account"
                className="hidden sm:block p-2 text-brand-parchment/80 hover:text-brand-gold transition-colors"
                aria-label="Account"
              >
                <User className="h-5 w-5" />
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden p-2 text-brand-parchment/80 hover:text-brand-gold transition-colors"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-obsidian md:hidden"
          >
            <div className="flex h-20 items-start justify-between px-4 pt-8">
            <Link href="/" className="flex items-center mt-5">
              <Logo priority className="h-20 sm:h-24" />
            </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-brand-parchment/80 hover:text-brand-gold transition-colors"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="absolute top-24 right-4">
              <ThemeToggle />
            </div>

            <motion.nav
              initial="closed"
              animate="open"
              variants={{
                open: { transition: { staggerChildren: 0.08 } },
                closed: {},
              }}
              className="flex flex-col items-center justify-center gap-8 pt-20"
            >
              {navLinks.map((link) => (
                <motion.div
                  key={link.href}
                  variants={{
                    open: { opacity: 1, y: 0 },
                    closed: { opacity: 0, y: 20 },
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="group relative font-serif text-4xl text-brand-parchment hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                    <motion.div 
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: '100%', opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="absolute -bottom-4 left-0 flex flex-col items-center gap-1 w-full"
                    >
                      <span className="h-0.5 w-16 bg-brand-gold rounded-full" />
                      <span className="h-px w-8 bg-brand-gold/40 rounded-full" />
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  open: { opacity: 1, y: 0 },
                  closed: { opacity: 0, y: 20 },
                }}
              >
                <Link
                  href="/account"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group relative font-serif text-4xl text-brand-parchment hover:text-brand-gold transition-colors"
                >
                  Account
                  <motion.div 
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: '100%', opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="absolute -bottom-4 left-0 flex flex-col items-center gap-1 w-full"
                  >
                    <span className="h-0.5 w-16 bg-brand-gold rounded-full" />
                    <span className="h-px w-8 bg-brand-gold/40 rounded-full" />
                  </motion.div>
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
