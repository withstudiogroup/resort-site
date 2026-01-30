'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface HeroProps {
  dict: Dictionary
  locale: Locale
}

const images = [
  'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=2574',
  'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2670',
  'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=2574',
  'https://images.unsplash.com/photo-1578922746465-3a80a228f223?q=80&w=2574',
]

export default function Hero({ dict, locale }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const slides = dict.hero.slides

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [slides.length])

  const previousSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(nextSlide, 6000)
      return () => clearInterval(timer)
    }
  }, [nextSlide, isPaused])

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    })
  }

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.05, opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={images[currentSlide]}
            alt={slides[currentSlide].title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-navy-900/20 to-navy-900/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/30 via-transparent to-navy-900/30" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="container-luxury"
          >
            {/* Pre-title Decorative Element */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center mb-8"
            >
              <div className="w-16 h-px bg-gold-400" />
              <div className="w-2 h-2 bg-gold-400 rounded-full mx-3 -mt-[3px]" />
              <div className="w-16 h-px bg-gold-400" />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display text-display-xl text-white mb-4"
            >
              {slides[currentSlide].title}{' '}
              <span className="italic text-gold-400 block sm:inline">
                {slides[currentSlide].highlight}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-body text-lg md:text-xl text-white/80 tracking-wide max-w-2xl mx-auto mb-12"
            >
              {slides[currentSlide].subtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href={`/${locale}/booking`}
                className="btn-luxury-filled group"
              >
                <span>{dict.hero.cta}</span>
              </Link>
              <Link
                href={`/${locale}/villas`}
                className="btn-luxury text-white border-white/50 hover:border-gold-500"
              >
                <span>{dict.hero.ctaSecondary}</span>
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators with Controls - WCAG 2.2.2 Compliant */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-32 left-1/2 -translate-x-1/2 flex items-center gap-4"
          role="group"
          aria-label="Slideshow controls"
        >
          {/* Previous Button */}
          <button
            onClick={previousSlide}
            className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center
                     text-white hover:border-gold-400 hover:text-gold-400 transition-all"
            aria-label="Previous slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Slide Indicators */}
          <div className="flex items-center gap-3">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`group relative h-2 transition-all duration-500 ${
                  index === currentSlide ? 'w-12' : 'w-6'
                }`}
                aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                aria-current={index === currentSlide ? 'true' : 'false'}
              >
                <span
                  className={`absolute inset-0 rounded-full transition-all duration-500 ${
                    index === currentSlide
                      ? 'bg-gold-400'
                      : 'bg-white/40 group-hover:bg-white/60'
                  }`}
                />
                {index === currentSlide && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute inset-0 rounded-full bg-gold-400"
                    transition={{ duration: 0.5 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center
                     text-white hover:border-gold-400 hover:text-gold-400 transition-all"
            aria-label="Next slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Pause/Play Button - WCAG 2.2.2 Requirement */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="w-10 h-10 ml-2 rounded-full border border-white/40 flex items-center justify-center
                     text-white hover:border-gold-400 hover:text-gold-400 transition-all"
            aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
          >
            {isPaused ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            )}
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: 0 }}
          transition={{ delay: 1.5 }}
          onClick={scrollToContent}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
                   text-white/80 hover:text-gold-400 transition-colors group focus:outline-none 
                   focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 focus:ring-offset-transparent rounded-lg p-2"
          aria-label="Scroll to content"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">{dict.hero.discover}</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.button>
      </div>

      {/* Side Decorative Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 0.3 : 0 }}
        transition={{ delay: 1 }}
        className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4"
      >
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-white to-transparent" />
        <span className="text-white text-xs tracking-[0.3em] uppercase -rotate-90 whitespace-nowrap origin-center">
          {dict.hero.location}
        </span>
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-white to-transparent" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 0.3 : 0 }}
        transition={{ delay: 1 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4"
      >
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-white to-transparent" />
        <span className="text-white text-xs tracking-[0.3em] uppercase -rotate-90 whitespace-nowrap origin-center">
          {dict.hero.since}
        </span>
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-white to-transparent" />
      </motion.div>

      {/* Corner Decorations */}
      <div className="absolute top-20 left-6 w-16 h-16 border-l border-t border-white/10 hidden lg:block" aria-hidden="true" />
      <div className="absolute top-20 right-6 w-16 h-16 border-r border-t border-white/10 hidden lg:block" aria-hidden="true" />
      <div className="absolute bottom-20 left-6 w-16 h-16 border-l border-b border-white/10 hidden lg:block" aria-hidden="true" />
      <div className="absolute bottom-20 right-6 w-16 h-16 border-r border-b border-white/10 hidden lg:block" aria-hidden="true" />
    </section>
  )
}
