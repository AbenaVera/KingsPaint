'use client'

import * as React from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  // Avoid hydration mismatch
  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className={cn("w-10 h-10", className)} />
  }

  const isDark = theme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn(
        'relative flex items-center justify-center px-4 py-2 rounded-full bg-brand-ink border border-brand-graphite text-[10px] font-bold uppercase tracking-[0.2em] text-brand-parchment/80 hover:text-brand-gold transition-colors overflow-hidden min-w-[140px]',
        className
      )}
      aria-label="Toggle theme"
    >
      <motion.span
        key={theme}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="inline-block"
      >
        {isDark ? 'DARK MODE' : 'LIGHT MODE'}
      </motion.span>
    </button>
  )
}
