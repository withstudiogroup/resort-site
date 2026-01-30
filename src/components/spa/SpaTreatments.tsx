'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

const treatmentImages = [
  [
    'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=2574',
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2670',
  ],
  [
    'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2670',
    'https://images.unsplash.com/photo-1558642084-fd07fae5282e?q=80&w=2670',
  ],
  [
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2670',
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=2574',
  ],
]

interface TreatmentCardProps {
  treatment: {
    title: string
    highlight: string
    description: string
  }
  images: string[]
  index: number
  locale: Locale
}

function TreatmentCard({ treatment, images, index, locale }: TreatmentCardProps) {
  const [currentImage, setCurrentImage] = useState(0)

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden mb-6">
        <Image
          src={images[currentImage]}
          alt={treatment.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        {/* Navigation */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImage(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                i === currentImage ? 'bg-white w-4' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <h3 className={`font-display text-navy-800 mb-3 ${locale === 'ko' ? 'text-lg' : 'text-xl'}`}>
        • {treatment.title} •
      </h3>
      <p className={`text-navy-600 leading-relaxed ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}>
        <span className="font-semibold text-navy-700">{treatment.highlight}</span>{' '}
        {treatment.description}
      </p>
    </motion.div>
  )
}

interface SpaTreatmentsProps {
  dict: Dictionary
  locale: Locale
}

export default function SpaTreatments({ dict, locale }: SpaTreatmentsProps) {
  const spa = dict.spa

  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className={`text-gold-500 tracking-[0.3em] uppercase ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
              {spa.treatments}
            </span>
          </div>
          <h2 className="font-display text-display-md text-navy-800 mb-6">
            {spa.treatmentsTitle} <span className="italic text-gold-600">{spa.treatmentsTitleHighlight}</span>
          </h2>
          <p className={`text-navy-600 leading-relaxed ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
            {spa.treatmentsDesc}
          </p>
        </motion.div>

        {/* Treatments Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {spa.treatmentsList.map((treatment, index) => (
            <TreatmentCard
              key={treatment.title}
              treatment={treatment}
              images={treatmentImages[index]}
              index={index}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
