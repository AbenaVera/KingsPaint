'use client'

import { useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Truck, Shield, RotateCcw, Download, Minus, Plus, ShoppingBag, Check } from 'lucide-react'
import { toast } from 'sonner'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { ProductCard } from '@/components/products/ProductCard'
import { getProductBySlug, products } from '@/lib/mock/products'
import { useCartStore } from '@/store/cartStore'
import { formatCurrency, calculateLitresNeeded, cn } from '@/lib/utils'

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = use(params)
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [selectedVolume, setSelectedVolume] = useState(product.volumes[0])
  const [quantity, setQuantity] = useState(1)
  const [roomSize, setRoomSize] = useState('')
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'application' | 'reviews'>('description')

  const { addItem, openCart } = useCartStore()

  const allImages = [product.image, ...product.gallery]
  const recommendedLitres = roomSize
    ? calculateLitresNeeded(parseFloat(roomSize), product.coveragePerLitre, product.coats)
    : null

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      volume: selectedVolume.litres,
      price: selectedVolume.price,
      quantity,
      image: product.image,
    })
    toast.success('Added to cart', {
      description: `${quantity}x ${product.name} (${selectedVolume.litres}L)`,
      action: {
        label: 'View Cart',
        onClick: openCart,
      },
    })
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="bg-brand-obsidian min-h-screen pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm">
            <ol className="flex items-center gap-2 text-brand-smoke">
              <li>
                <Link href="/" className="hover:text-brand-parchment transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/products" className="hover:text-brand-parchment transition-colors">
                  Products
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link
                  href={`/collections/${product.category}`}
                  className="hover:text-brand-parchment transition-colors capitalize"
                >
                  {product.category}
                </Link>
              </li>
              <li>/</li>
              <li className="text-brand-parchment">{product.name}</li>
            </ol>
          </nav>

          {/* Product Main */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left - Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative aspect-square rounded-lg overflow-hidden bg-brand-ink"
              >
                <Image
                  src={allImages[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>

              {/* Thumbnails */}
              <div className="flex gap-3">
                {allImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      'relative w-20 h-20 rounded overflow-hidden bg-brand-ink transition-all',
                      selectedImage === index
                        ? 'ring-2 ring-brand-gold'
                        : 'opacity-60 hover:opacity-100'
                    )}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right - Product Info */}
            <div className="space-y-6">
              {/* Category */}
              <p className="text-xs uppercase tracking-widest text-brand-smoke">
                {product.category} · {product.subcategory}
              </p>

              {/* Name */}
              <h1 className="font-serif text-3xl md:text-4xl text-brand-parchment">
                {product.name}
              </h1>

              {/* Tagline */}
              <p className="font-serif italic text-lg text-brand-smoke">{product.tagline}</p>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'h-4 w-4',
                        i < Math.floor(product.rating)
                          ? 'fill-brand-gold text-brand-gold'
                          : 'text-brand-graphite'
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm text-brand-smoke">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Color Selector */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-brand-parchment">Colour</h3>
                  <span className="text-sm text-brand-smoke">{selectedColor.name}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        'relative w-10 h-10 rounded-full transition-all',
                        selectedColor.name === color.name
                          ? 'ring-2 ring-brand-gold ring-offset-2 ring-offset-brand-obsidian'
                          : 'hover:scale-110'
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColor.name === color.name && (
                        <Check
                          className={cn(
                            'absolute inset-0 m-auto h-5 w-5',
                            // Use dark check for light colors
                            ['#FFFFFF', '#F5F5F5', '#FAF8F5', '#F2EDE6'].includes(color.hex.toUpperCase())
                              ? 'text-brand-obsidian'
                              : 'text-white'
                          )}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Volume Selector */}
              <div>
                <h3 className="text-sm font-medium text-brand-parchment mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {product.volumes.map((vol) => (
                    <button
                      key={vol.litres}
                      onClick={() => setSelectedVolume(vol)}
                      className={cn(
                        'px-4 py-2 rounded border transition-colors',
                        selectedVolume.litres === vol.litres
                          ? 'border-brand-gold bg-brand-gold/10 text-brand-gold'
                          : 'border-brand-graphite text-brand-smoke hover:border-brand-smoke'
                      )}
                    >
                      {vol.litres}L - {formatCurrency(vol.price)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Coverage Calculator */}
              <div className="p-4 bg-brand-ink rounded-lg border border-brand-graphite">
                <h3 className="text-sm font-medium text-brand-parchment mb-2">
                  Coverage Calculator
                </h3>
                <p className="text-xs text-brand-smoke mb-3">
                  Enter your room size to calculate how much paint you need.
                </p>
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <input
                      type="number"
                      value={roomSize}
                      onChange={(e) => setRoomSize(e.target.value)}
                      placeholder="Room size"
                      className="w-full px-4 py-2 bg-brand-obsidian border border-brand-graphite rounded text-brand-parchment placeholder:text-brand-smoke focus:outline-none focus:border-brand-gold"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-brand-smoke">
                      m²
                    </span>
                  </div>
                </div>
                {recommendedLitres && (
                  <p className="mt-3 text-sm text-brand-parchment">
                    You need approximately{' '}
                    <span className="font-medium text-brand-gold">{recommendedLitres}L</span> for{' '}
                    {product.coats} coats
                  </p>
                )}
                <p className="mt-2 text-xs text-brand-smoke">
                  Coverage: {product.coveragePerLitre}m² per litre · {product.coats} coats
                  recommended
                </p>
              </div>

              {/* Price & Add to Cart */}
              <div className="pt-4 border-t border-brand-graphite">
                <div className="flex items-center justify-between mb-4">
                  <p className="font-serif text-3xl text-brand-gold">
                    {formatCurrency(selectedVolume.price)}
                  </p>
                  {product.inStock ? (
                    <span className="flex items-center gap-1 text-sm text-brand-sage">
                      <Check className="h-4 w-4" />
                      In Stock
                    </span>
                  ) : (
                    <span className="text-sm text-brand-rust">Out of Stock</span>
                  )}
                </div>

                {/* Quantity & Add to Cart */}
                <div className="flex gap-3">
                  <div className="flex items-center bg-brand-ink border border-brand-graphite rounded">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 text-brand-smoke hover:text-brand-parchment transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center text-brand-parchment">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 text-brand-smoke hover:text-brand-parchment transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-brand-gold text-brand-obsidian font-medium rounded hover:bg-brand-gold-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    Add to Cart
                  </button>
                </div>

                {/* Secondary CTA */}
                <button className="w-full mt-3 py-3 border border-brand-graphite text-brand-parchment rounded hover:border-brand-smoke transition-colors flex items-center justify-center gap-2">
                  <Download className="h-4 w-4" />
                  Download Data Sheet
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4 pt-4 border-t border-brand-graphite">
                <div className="flex items-center gap-2 text-sm text-brand-smoke">
                  <Truck className="h-4 w-4 text-brand-gold" />
                  Free delivery over GHS 200
                </div>
                <div className="flex items-center gap-2 text-sm text-brand-smoke">
                  <Shield className="h-4 w-4 text-brand-gold" />
                  Secure Payment
                </div>
                <div className="flex items-center gap-2 text-sm text-brand-smoke">
                  <RotateCcw className="h-4 w-4 text-brand-gold" />
                  30-day Returns
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-16 pt-16 border-t border-brand-graphite">
            {/* Tab Headers */}
            <div className="flex gap-8 border-b border-brand-graphite">
              {(['description', 'specs', 'application', 'reviews'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'pb-4 text-sm font-medium transition-colors capitalize relative',
                    activeTab === tab ? 'text-brand-gold' : 'text-brand-smoke hover:text-brand-parchment'
                  )}
                >
                  {tab === 'specs' ? 'Specifications' : tab === 'application' ? 'Application Guide' : tab}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="py-8">
              <AnimatePresence mode="wait">
                {activeTab === 'description' && (
                  <motion.div
                    key="description"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="prose prose-invert max-w-none"
                  >
                    <p className="text-brand-smoke leading-relaxed">{product.tagline}</p>
                    <p className="text-brand-smoke leading-relaxed mt-4">
                      Perfect for {product.subcategory.toLowerCase()} applications, this{' '}
                      {product.finish.toLowerCase()} finish paint delivers exceptional coverage and durability.
                      Ideal for both professional contractors and DIY enthusiasts who demand quality results.
                    </p>
                    <h3 className="text-brand-parchment font-serif text-xl mt-6 mb-3">Key Features</h3>
                    <ul className="text-brand-smoke space-y-2">
                      <li>Premium quality {product.finish.toLowerCase()} finish</li>
                      <li>Excellent coverage at {product.coveragePerLitre}m² per litre</li>
                      <li>Quick drying time: {product.dryingTime}</li>
                      <li>Available in {product.colors.length} designer colours</li>
                      <li>Low VOC formula for healthier indoor air quality</li>
                    </ul>
                  </motion.div>
                )}

                {activeTab === 'specs' && (
                  <motion.div
                    key="specs"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { label: 'Category', value: product.category },
                        { label: 'Subcategory', value: product.subcategory },
                        { label: 'Finish', value: product.finish },
                        { label: 'Coverage', value: `${product.coveragePerLitre}m² per litre` },
                        { label: 'Drying Time', value: product.dryingTime },
                        { label: 'Recommended Coats', value: product.coats.toString() },
                        { label: 'Available Sizes', value: product.volumes.map((v) => `${v.litres}L`).join(', ') },
                        { label: 'Colour Options', value: product.colors.length.toString() },
                      ].map((spec) => (
                        <div key={spec.label} className="flex justify-between py-3 border-b border-brand-graphite">
                          <span className="text-brand-smoke">{spec.label}</span>
                          <span className="text-brand-parchment capitalize">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'application' && (
                  <motion.div
                    key="application"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <ol className="space-y-6">
                      {[
                        {
                          title: 'Surface Preparation',
                          content: 'Ensure surface is clean, dry, and free from dust, grease, and loose material. Fill any cracks or holes and sand smooth.',
                        },
                        {
                          title: 'Priming',
                          content: 'Apply a suitable primer if painting new surfaces or covering dark colours. Allow primer to dry completely.',
                        },
                        {
                          title: 'Mixing',
                          content: 'Stir paint thoroughly before use. Do not thin unless absolutely necessary.',
                        },
                        {
                          title: 'Application',
                          content: `Apply using a brush, roller, or spray gun. Work in sections for even coverage. Allow ${product.dryingTime} between coats.`,
                        },
                        {
                          title: 'Clean Up',
                          content: 'Clean tools immediately after use with warm soapy water. Store unused paint in a cool, dry place with lid tightly sealed.',
                        },
                      ].map((step, index) => (
                        <li key={index} className="flex gap-4">
                          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-gold text-brand-obsidian font-medium flex items-center justify-center">
                            {index + 1}
                          </span>
                          <div>
                            <h4 className="text-brand-parchment font-medium">{step.title}</h4>
                            <p className="text-brand-smoke mt-1">{step.content}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                )}

                {activeTab === 'reviews' && (
                  <motion.div
                    key="reviews"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="flex items-center gap-8 mb-8">
                      <div className="text-center">
                        <p className="font-serif text-5xl text-brand-gold">{product.rating}</p>
                        <div className="flex justify-center mt-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                'h-4 w-4',
                                i < Math.floor(product.rating)
                                  ? 'fill-brand-gold text-brand-gold'
                                  : 'text-brand-graphite'
                              )}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-brand-smoke mt-1">{product.reviewCount} reviews</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {[
                        {
                          author: 'Kwame A.',
                          rating: 5,
                          date: '2 weeks ago',
                          content: 'Excellent coverage and the colour is exactly as shown. Very happy with my purchase.',
                        },
                        {
                          author: 'Ama S.',
                          rating: 4,
                          date: '1 month ago',
                          content: 'Good quality paint. Dries quickly and applies smoothly. Would recommend.',
                        },
                        {
                          author: 'Kofi M.',
                          rating: 5,
                          date: '2 months ago',
                          content: 'Used this for my entire home renovation. Professional finish every time.',
                        },
                      ].map((review, index) => (
                        <div key={index} className="p-4 bg-brand-ink rounded-lg border border-brand-graphite">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-brand-parchment">{review.author}</span>
                            <span className="text-xs text-brand-smoke">{review.date}</span>
                          </div>
                          <div className="flex mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={cn(
                                  'h-3 w-3',
                                  i < review.rating
                                    ? 'fill-brand-gold text-brand-gold'
                                    : 'text-brand-graphite'
                                )}
                              />
                            ))}
                          </div>
                          <p className="text-sm text-brand-smoke">{review.content}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16 pt-16 border-t border-brand-graphite">
              <h2 className="font-serif text-3xl text-brand-parchment mb-8">
                Related <span className="italic text-brand-gold">Products</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
