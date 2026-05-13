import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { Hero } from '@/components/home/Hero'
import { BrandBar } from '@/components/home/BrandBar'
import { FeaturedCollections } from '@/components/home/FeaturedCollections'
import { ProductShowcase } from '@/components/home/ProductShowcase'
import { BrandStory } from '@/components/home/BrandStory'
import { ColorInspiration } from '@/components/home/ColorInspiration'
import { Testimonials } from '@/components/home/Testimonials'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
        <Hero />
        <BrandBar />
        <FeaturedCollections />
        <ProductShowcase />
        <BrandStory />
        <ColorInspiration />
        <Testimonials />
      </main>
      <Footer />
    </>
  )
}
