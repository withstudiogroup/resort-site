'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, Users, Bed, Bath, Waves } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface VillaCardProps {
  villa: {
    id: number
    name: string
    tagline: string
    description: string
    images: string[]
    size: string
    guests: string
    bedrooms: number
    bathrooms: number
    poolSize?: string
    features: string[]
  }
  reversed?: boolean
  onViewFloorplan: () => void
  dict: Dictionary
  locale: Locale
}

export default function VillaCard({ villa, reversed = false, onViewFloorplan, dict, locale }: VillaCardProps) {
  const [currentImage, setCurrentImage] = useState(0)
  const specs = dict.villasPage.specs

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % villa.images.length)
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + villa.images.length) % villa.images.length)

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className={`grid lg:grid-cols-2 gap-8 lg:gap-0 items-center ${
        reversed ? 'lg:flex-row-reverse' : ''
      }`}
    >
      {/* Image Gallery */}
      <div className={`relative ${reversed ? 'lg:order-2' : ''}`}>
        <div className="relative aspect-[4/3] overflow-hidden group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Image
                src={villa.images[currentImage]}
                alt={`${villa.name} - Image ${currentImage + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </AnimatePresence>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Navigation Arrows */}
          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={prevImage}
              className="w-10 h-10 bg-white/90 backdrop-blur-sm flex items-center justify-center
                       text-navy-800 hover:bg-gold-400 hover:text-navy-900 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextImage}
              className="w-10 h-10 bg-white/90 backdrop-blur-sm flex items-center justify-center
                       text-navy-800 hover:bg-gold-400 hover:text-navy-900 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            {villa.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`h-1 transition-all duration-300 ${
                  index === currentImage ? 'w-8 bg-gold-400' : 'w-4 bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>

          {/* Decorative Corner */}
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-gold-400/50" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-gold-400/50 hidden group-hover:block" />
        </div>
      </div>

      {/* Content */}
      <div className={`${reversed ? 'lg:order-1 lg:pr-16' : 'lg:pl-16'}`}>
        {/* Villa Name */}
        <div className="mb-6">
          <span className="text-gold-500 text-xs tracking-[0.3em] uppercase block mb-2">
            • {villa.tagline} •
          </span>
          <h3 className="font-display text-3xl md:text-4xl text-navy-800">
            {villa.name}
          </h3>
        </div>

        {/* Description */}
        <p className="text-navy-600 leading-relaxed mb-8">
          {villa.description}
        </p>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 pb-8 border-b border-sand-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sand-100 flex items-center justify-center">
              <Maximize2 className="w-4 h-4 text-gold-500" />
            </div>
            <div>
              <div className="text-navy-800 font-medium">{villa.size}</div>
              <div className={`text-navy-500 uppercase tracking-wider ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>{specs.size}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sand-100 flex items-center justify-center">
              <Users className="w-4 h-4 text-gold-500" />
            </div>
            <div>
              <div className="text-navy-800 font-medium">{villa.guests}</div>
              <div className={`text-navy-500 uppercase tracking-wider ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>{specs.guests}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sand-100 flex items-center justify-center">
              <Bed className="w-4 h-4 text-gold-500" />
            </div>
            <div>
              <div className="text-navy-800 font-medium">{villa.bedrooms}</div>
              <div className={`text-navy-500 uppercase tracking-wider ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>{specs.bedrooms}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sand-100 flex items-center justify-center">
              {villa.poolSize ? (
                <Waves className="w-4 h-4 text-gold-500" />
              ) : (
                <Bath className="w-4 h-4 text-gold-500" />
              )}
            </div>
            <div>
              <div className="text-navy-800 font-medium">
                {villa.poolSize || villa.bathrooms}
              </div>
              <div className={`text-navy-500 uppercase tracking-wider ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
                {villa.poolSize ? specs.pool : specs.bathrooms}
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-8">
          {villa.features.map((feature) => (
            <span
              key={feature}
              className="px-3 py-1 bg-sand-100 text-navy-600 text-xs tracking-wider"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-4">
          <button
            onClick={onViewFloorplan}
            className="btn-luxury"
          >
            <span>{dict.villasPage.viewFloorplan}</span>
          </button>
          <a href={`/${locale}/booking`} className="btn-luxury-filled">
            <span>{dict.villasPage.bookNow}</span>
          </a>
        </div>
      </div>
    </motion.div>
  )
}
