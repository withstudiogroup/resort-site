'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2698',
    title: 'Celebrations',
    subtitle: 'in paradise',
  },
  {
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=2670',
    title: 'Dream',
    subtitle: 'weddings',
  },
  {
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2670',
    title: 'Corporate',
    subtitle: 'retreats',
  },
  {
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2669',
    title: 'Private',
    subtitle: 'gatherings',
  },
]

export default function EventsHero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative h-[70vh] min-h-[600px] overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <Image
            src={heroSlides[currentSlide].image}
            alt={heroSlides[currentSlide].title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-navy-900/60" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-display-lg text-white mb-4">
              <span className="block">{heroSlides[currentSlide].title}</span>
              <span className="block italic text-gold-400">
                {heroSlides[currentSlide].subtitle}
              </span>
            </h1>
          </motion.div>
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-white/80 text-lg max-w-2xl mt-4"
        >
          Create unforgettable moments in the world&apos;s most exclusive setting
        </motion.p>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-gold-400 w-8'
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
