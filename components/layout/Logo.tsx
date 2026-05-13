'use client'

import Image from 'next/image'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface LogoProps {
  width?: number
  height?: number
  className?: string
  priority?: boolean
}

export function Logo({ width = 200, height = 200, className, priority = false }: LogoProps) {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  const logoSrc = mounted && theme === 'light' ? '/logol.png' : '/logo.png'

  return (
    <div className={cn("relative flex items-center", className)}>
      <Image
        src={logoSrc}
        alt="Kings Paint"
        width={width}
        height={height}
        className={cn(
          "h-14 w-auto sm:h-16 md:h-18 object-contain transition-all",
          mounted && theme === "light" && "mix-blend-multiply",
          className
        )}
        priority={priority}
      />
    </div>
  )
}
