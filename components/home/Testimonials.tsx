'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { fadeUp, viewportOnce } from '@/lib/motion'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const testimonials = [
  {
    id: 1,
    quote: 'Kings Paint transformed our family home. The Silkstone Emulsion coverage is exceptional, and the finish has held up beautifully after two rainy seasons.',
    author: 'Kwame Asante',
    role: 'Homeowner, East Legon',
    rating: 5,
  },
  {
    id: 2,
    quote: 'As a contractor, I need paint I can trust. Kings Paint delivers consistent quality across their entire range. My clients always comment on the professional finish.',
    author: 'Kofi Mensah',
    role: 'Building Contractor, Kumasi',
    rating: 5,
  },
  {
    id: 3,
    quote: 'The colour consultation service helped me choose the perfect palette for my boutique. The Metallic Finish collection adds such elegance to the space.',
    author: 'Ama Serwaa',
    role: 'Business Owner, Accra',
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="bg-brand-ink py-20 md:py-28 border-t border-brand-graphite overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={viewportOnce}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeUp}
            className="font-serif text-4xl md:text-5xl text-brand-parchment"
          >
            What Our <span className="italic text-brand-gold">Customers</span> Say
          </motion.h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Quote Icon */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-10">
            <Quote className="h-16 w-16 text-brand-gold/20" />
          </div>

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="pb-16"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="text-center px-8 md:px-16">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-brand-gold text-brand-gold"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="font-serif text-xl md:text-2xl text-brand-parchment italic leading-relaxed mb-8">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div>
                    <p className="font-medium text-brand-parchment">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-brand-smoke">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation buttons if needed, but Swiper has default ones. 
              However, to keep the custom look from the previous implementation: */}
          <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-0 right-0 justify-between pointer-events-none z-20">
             {/* We can use Swiper's default or custom buttons. 
                 The previous implementation had buttons at the bottom. 
                 I'll stick to the bottom navigation for consistency but powered by Swiper. */}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet {
          background: var(--brand-graphite) !important;
          opacity: 1 !important;
        }
        .swiper-pagination-bullet-active {
          background: var(--brand-gold) !important;
        }
      `}</style>
    </section>
  )
}
