import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Carousel } from '@/components/home/Carousel'
import { TextDiscover } from '@/components/home/TextDiscover'
import { Brands } from '@/components/home/Brands'
import { ColorChart } from '@/components/home/ColorChart'
import { ProductsSection } from '@/components/home/ProductsSection'
import { Services } from '@/components/home/Services'
import { Heritage } from '@/components/home/Heritage'
import { PaymentMethods } from '@/components/home/PaymentMethods'
import { ContactUs } from '@/components/home/ContactUs'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Carousel />
        <TextDiscover />
        <Brands />
        <ColorChart />
        <ProductsSection />
        <Services />
        <Heritage />
        <PaymentMethods />
        <ContactUs />
      </main>
      <Footer />
    </>
  )
}
