'use client'

import { motion } from 'framer-motion'
import VillaCard from './VillaCard'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface Villa {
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

interface VillaCategoryProps {
  id: string
  title: string
  titleHighlight: string
  subtitle: string
  description: string
  villas: Villa[]
  onViewFloorplan: (villaId: number) => void
  theme?: 'light' | 'dark'
  dict: Dictionary
  locale: Locale
}

export default function VillaCategory({
  id,
  title,
  titleHighlight,
  subtitle,
  description,
  villas,
  onViewFloorplan,
  theme = 'light',
  dict,
  locale,
}: VillaCategoryProps) {
  const isDark = theme === 'dark'

  return (
    <section
      id={id}
      className={`section-padding ${isDark ? 'bg-navy-900' : 'bg-sand-50'} relative overflow-hidden`}
    >
      {/* Background Pattern */}
      <div className={`absolute inset-0 opacity-[0.02] ${isDark ? 'invert' : ''}`}>
        <svg width="100%" height="100%">
          <pattern
            id={`pattern-${id}`}
            patternUnits="userSpaceOnUse"
            width="60"
            height="60"
          >
            <circle cx="30" cy="30" r="1" fill="#0F1C30" />
          </pattern>
          <rect width="100%" height="100%" fill={`url(#pattern-${id})`} />
        </svg>
      </div>

      <div className="container-luxury relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-20"
        >
          {/* Category Label */}
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-12 h-px ${isDark ? 'bg-gold-400' : 'bg-gold-500'}`} />
            <span className={`text-xs tracking-[0.3em] uppercase ${
              isDark ? 'text-gold-400' : 'text-gold-500'
            }`}>
              {subtitle}
            </span>
          </div>

          {/* Title */}
          <h2 className={`font-display text-display-md mb-6 ${
            isDark ? 'text-white' : 'text-navy-800'
          }`}>
            {title}{' '}
            <span className={`italic ${isDark ? 'text-gold-400' : 'text-gold-600'}`}>
              {titleHighlight}
            </span>
          </h2>

          {/* Description */}
          <p className={`text-lg leading-relaxed ${
            isDark ? 'text-white/70' : 'text-navy-600'
          }`}>
            {description}
          </p>
        </motion.div>

        {/* Villas List */}
        <div className="space-y-24 lg:space-y-32">
          {villas.map((villa, index) => (
            <VillaCard
              key={villa.id}
              villa={villa}
              reversed={index % 2 === 1}
              onViewFloorplan={() => onViewFloorplan(villa.id)}
              dict={dict}
              locale={locale}
            />
          ))}
        </div>
      </div>

      {/* Decorative Elements */}
      {isDark && (
        <>
          <div className="absolute top-20 right-20 w-40 h-40 opacity-5">
            <svg viewBox="0 0 100 100" className="w-full h-full text-gold-400">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </div>
          <div className="absolute bottom-20 left-20 w-32 h-32 opacity-5">
            <svg viewBox="0 0 100 100" className="w-full h-full text-gold-400">
              <rect x="10" y="10" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </div>
        </>
      )}
    </section>
  )
}
