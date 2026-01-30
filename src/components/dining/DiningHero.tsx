'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface DiningHeroProps {
  dict: Dictionary
  locale: Locale
}

const heroImages = [
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2670',
  'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2670',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2574',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2670',
]

export default function DiningHero({ dict, locale }: DiningHeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const heroSlides = dict.dining.heroSlides

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Slides */}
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
            src={heroImages[currentSlide]}
            alt="Dining experience"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-navy-900/20 to-navy-900/60" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-display-lg text-white mb-6">
              <span className="block">{heroSlides[currentSlide].title[0]}</span>
              <span className="block italic text-gold-400">
                {heroSlides[currentSlide].title[1]}
              </span>
            </h1>
          </motion.div>
        </AnimatePresence>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12"
        >
          <div className="flex flex-col items-center gap-3">
            <span className={`text-white/60 tracking-[0.3em] uppercase ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
              {dict.dining.discover}
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-px h-12 bg-gradient-to-b from-gold-400 to-transparent"
            />
          </div>
        </motion.div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 right-8 z-20 flex flex-col gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-gold-400 scale-125'
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
