'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, ShoppingBag, Eye } from 'lucide-react'
import { formatCurrency, cn } from '@/lib/utils'
import type { Product } from '@/lib/mock/products'

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const priceRange =
    product.volumes.length > 1
      ? `${formatCurrency(product.volumes[0].price)} – ${formatCurrency(product.volumes[product.volumes.length - 1].price)}`
      : formatCurrency(product.volumes[0].price)

  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      className={cn('group', className)}
    >
      <Link href={`/products/${product.slug}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-brand-ink mb-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.new && (
              <span className="px-2 py-1 text-xs font-medium uppercase tracking-wider bg-brand-gold text-brand-obsidian rounded">
                New
              </span>
            )}
            {product.bestseller && (
              <span className="px-2 py-1 text-xs font-medium uppercase tracking-wider bg-brand-parchment text-brand-obsidian rounded">
                Bestseller
              </span>
            )}
          </div>

          {/* Hover Overlay */}
          <motion.div
            variants={{
              rest: { opacity: 0 },
              hover: { opacity: 1 },
            }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/60 flex items-center justify-center gap-3"
          >
            <button
              onClick={(e) => {
                e.preventDefault()
                // Quick add to cart functionality can be added here
              }}
              className="flex items-center gap-2 px-4 py-2.5 bg-brand-gold text-brand-obsidian text-sm font-medium rounded hover:bg-brand-gold-light transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </button>
            <span className="flex items-center gap-2 px-4 py-2.5 border border-brand-parchment text-brand-parchment text-sm font-medium rounded hover:bg-brand-parchment/10 transition-colors">
              <Eye className="h-4 w-4" />
              View
            </span>
          </motion.div>
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          {/* Category & Finish */}
          <p className="text-xs uppercase tracking-widest text-brand-smoke">
            {product.category} · {product.finish}
          </p>

          {/* Name */}
          <h3 className="font-serif text-lg text-brand-parchment group-hover:text-brand-gold transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    'h-3.5 w-3.5',
                    i < Math.floor(product.rating)
                      ? 'fill-brand-gold text-brand-gold'
                      : 'text-brand-graphite'
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-brand-smoke">({product.reviewCount})</span>
          </div>

          {/* Price */}
          <p className="font-serif text-lg text-brand-gold">{priceRange}</p>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                className="w-4 h-4 rounded-full border border-brand-graphite"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-brand-smoke">
                +{product.colors.length - 4} colours
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
