'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Clock, Users, Utensils } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface Restaurant {
  name: string
  subtitle: string
  description: string
  highlight: string
  images: string[]
  cuisine: string
  capacity: string
  hours: string
  dressCode: string
}

interface RestaurantCardProps {
  restaurant: Restaurant
  reversed?: boolean
  dict: Dictionary
  locale: Locale
}

export default function RestaurantCard({ restaurant, reversed = false, dict, locale }: RestaurantCardProps) {
  const [currentImage, setCurrentImage] = useState(0)
  const dining = dict.dining

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % restaurant.images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + restaurant.images.length) % restaurant.images.length)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
        reversed ? 'lg:direction-rtl' : ''
      }`}
    >
      {/* Image Gallery */}
      <div className={`relative ${reversed ? 'lg:order-2 lg:direction-ltr' : ''}`}>
        <div className="relative aspect-[4/3] overflow-hidden group">
          <Image
            src={restaurant.images[currentImage]}
            alt={restaurant.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          {/* Navigation Arrows */}
          {restaurant.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gold-500 hover:text-white"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gold-500 hover:text-white"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Image Counter */}
          <div className="absolute bottom-4 left-4 bg-navy-900/80 backdrop-blur-sm px-3 py-1">
            <span className="text-white text-sm">
              {currentImage + 1} / {restaurant.images.length}
            </span>
          </div>
        </div>

        {/* Thumbnail Strip */}
        {restaurant.images.length > 1 && (
          <div className="flex gap-2 mt-4">
            {restaurant.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`relative w-16 h-12 overflow-hidden transition-all duration-300 ${
                  index === currentImage
                    ? 'ring-2 ring-gold-500'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <Image
                  src={img}
                  alt={`${restaurant.name} ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className={reversed ? 'lg:order-1 lg:direction-ltr' : ''}>
        {/* Name */}
        <h3 className="font-display text-3xl md:text-4xl text-navy-800 mb-2">
          <span className="text-gold-600 italic">{restaurant.name}</span>
          <span className="text-navy-400 text-xl md:text-2xl block mt-1">
            — {restaurant.subtitle}
          </span>
        </h3>

        {/* Description */}
        <p className={`text-navy-600 leading-relaxed mt-6 mb-4 ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
          <span className="font-semibold text-navy-800">{restaurant.highlight}</span>{' '}
          {restaurant.description}
        </p>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4 mt-8 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sand-100 flex items-center justify-center">
              <Utensils className="w-4 h-4 text-gold-500" />
            </div>
            <div>
              <p className={`text-navy-400 uppercase tracking-wider ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>{dining.cuisine}</p>
              <p className="text-navy-700 font-medium">{restaurant.cuisine}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sand-100 flex items-center justify-center">
              <Users className="w-4 h-4 text-gold-500" />
            </div>
            <div>
              <p className={`text-navy-400 uppercase tracking-wider ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>{dining.capacity}</p>
              <p className="text-navy-700 font-medium">{restaurant.capacity}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sand-100 flex items-center justify-center">
              <Clock className="w-4 h-4 text-gold-500" />
            </div>
            <div>
              <p className={`text-navy-400 uppercase tracking-wider ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>{dining.hours}</p>
              <p className="text-navy-700 font-medium">{restaurant.hours}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sand-100 flex items-center justify-center">
              <span className="text-gold-500 text-sm font-medium">DC</span>
            </div>
            <div>
              <p className={`text-navy-400 uppercase tracking-wider ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>{dining.dressCode}</p>
              <p className="text-navy-700 font-medium">{restaurant.dressCode}</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a href={`/${locale}/contact`} className="btn-luxury">
            <span>{dining.reserveTable}</span>
          </a>
          <a
            href="#menu"
            className={`text-navy-500 tracking-wider uppercase hover:text-gold-500 transition-colors link-underline ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}
          >
            {dining.viewMenu}
          </a>
        </div>
      </div>
    </motion.div>
  )
}
