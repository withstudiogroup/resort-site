'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, Users, Bed } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface VillasPreviewProps {
  dict: Dictionary
  locale: Locale
}

const villaImages = [
  'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=2673',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2525',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2670',
]

export default function VillasPreview({ dict, locale }: VillasPreviewProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  const villas = dict.villas.preview

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  const nextVilla = () => setCurrentIndex((prev) => (prev + 1) % villas.length)
  const prevVilla = () => setCurrentIndex((prev) => (prev - 1 + villas.length) % villas.length)

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-navy-900 overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0">
        <Image
          src={villaImages[currentIndex]}
          alt={villas[currentIndex].name}
          fill
          className="object-cover transition-opacity duration-700"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-900/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/40 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container-luxury py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Section Label */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-px bg-gold-400" />
                <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">
                  {dict.villas.sectionLabel}
                </span>
              </div>

              {/* Section Title */}
              <h2 className="font-display text-display-lg text-white mb-6">
                {dict.villas.title.split(' ').slice(0, 1).join(' ')}{' '}
                <span className="italic text-gold-400">{dict.villas.title.split(' ').slice(1, 2).join(' ')}</span>
                <br />
                {dict.villas.title.split(' ').slice(2, 3).join(' ')}{' '}
                <span className="italic text-gold-400">{dict.villas.title.split(' ').slice(3).join(' ')}</span>
              </h2>

              {/* Villa Name */}
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="font-display text-2xl md:text-3xl text-white mb-2">
                  {villas[currentIndex].name}
                </h3>
                <p className="text-gold-400 text-sm tracking-wider italic mb-6">
                  {villas[currentIndex].tagline}
                </p>
                <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-md">
                  {villas[currentIndex].description}
                </p>
              </motion.div>

              {/* Villa Specs */}
              <motion.div
                key={`specs-${currentIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center gap-8 mb-10"
              >
                <div className="flex items-center gap-2 text-white/60">
                  <Maximize2 className="w-4 h-4 text-gold-400" />
                  <span className="text-sm">{villas[currentIndex].size}</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <Users className="w-4 h-4 text-gold-400" />
                  <span className="text-sm">{villas[currentIndex].guests} {dict.villas.guests}</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <Bed className="w-4 h-4 text-gold-400" />
                  <span className="text-sm">{villas[currentIndex].bedrooms} {dict.villas.bedroom}</span>
                </div>
              </motion.div>

              {/* CTA */}
              <Link href={`/${locale}/villas`} className="btn-luxury inline-flex">
                <span>{dict.villas.viewAll}</span>
              </Link>
            </motion.div>

            {/* Right - Navigation & Image Preview */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              {/* Image Grid Preview */}
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  {villas.map((villa, index) => (
                    <motion.button
                      key={villa.name}
                      onClick={() => setCurrentIndex(index)}
                      className={`relative aspect-[4/3] overflow-hidden group ${
                        index === 2 ? 'col-span-2' : ''
                      }`}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src={villaImages[index]}
                        alt={villa.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div
                        className={`absolute inset-0 transition-all duration-300 ${
                          currentIndex === index
                            ? 'bg-navy-900/20 ring-2 ring-gold-400 ring-inset'
                            : 'bg-navy-900/40 group-hover:bg-navy-900/20'
                        }`}
                      />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h4 className="font-display text-lg text-white">{villa.name}</h4>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Navigation Arrows */}
                <div className="absolute -bottom-16 left-0 flex items-center gap-4">
                  <button
                    onClick={prevVilla}
                    className="w-12 h-12 border border-white/30 flex items-center justify-center
                             text-white/60 hover:text-gold-400 hover:border-gold-400 transition-colors"
                    aria-label="Previous villa"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextVilla}
                    className="w-12 h-12 border border-white/30 flex items-center justify-center
                             text-white/60 hover:text-gold-400 hover:border-gold-400 transition-colors"
                    aria-label="Next villa"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="text-white/40 text-sm ml-4">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(villas.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
        <button
          onClick={prevVilla}
          className="w-10 h-10 border border-white/30 flex items-center justify-center
                   text-white/60 hover:text-gold-400 hover:border-gold-400 transition-colors"
          aria-label="Previous villa"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-white/40 text-sm">
          {String(currentIndex + 1).padStart(2, '0')} / {String(villas.length).padStart(2, '0')}
        </span>
        <button
          onClick={nextVilla}
          className="w-10 h-10 border border-white/30 flex items-center justify-center
                   text-white/60 hover:text-gold-400 hover:border-gold-400 transition-colors"
          aria-label="Next villa"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  )
}
