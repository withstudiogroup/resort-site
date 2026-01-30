'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Brain, Dumbbell, Sparkles, Leaf, Download, LucideIcon } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

const wellnessIcons: LucideIcon[] = [Brain, Dumbbell, Sparkles, Leaf]

const wellnessImages = [
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2670',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2670',
  'https://images.unsplash.com/photo-1560750588-73207b1ef5b0?q=80&w=2670',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2670',
]

interface SpaWellnessProps {
  dict: Dictionary
  locale: Locale
}

export default function SpaWellness({ dict, locale }: SpaWellnessProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])
  const spa = dict.spa

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2670"
          alt="Yoga and wellness"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-900/70" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 section-padding">
        <div className="container-luxury">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mb-16"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold-400" />
              <span className={`text-gold-400 tracking-[0.3em] uppercase ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
                {spa.wellness}
              </span>
            </div>
            <h2 className="font-display text-display-md text-white mb-6">
              <span className="italic text-gold-400">{spa.wellnessTitle}</span> {spa.wellnessTitleHighlight}
            </h2>
            <p className={`text-white/80 leading-relaxed mb-8 ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
              {spa.wellnessDesc}
            </p>
            <a
              href="/spa-menu.pdf"
              className={`inline-flex items-center gap-2 text-gold-400 tracking-wider uppercase hover:text-gold-300 transition-colors ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}
            >
              <Download className="w-4 h-4" />
              <span>{spa.downloadMenu}</span>
            </a>
          </motion.div>

          {/* Wellness Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {spa.wellnessServices.map((service, index) => {
              const Icon = wellnessIcons[index]
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden mb-6">
                    <Image
                      src={wellnessImages[index]}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />

                    {/* Icon */}
                    <div className="absolute bottom-4 left-4 w-12 h-12 bg-gold-500 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className={`font-display text-white mb-2 ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
                    • {service.title} •
                  </h3>
                  <p className={`text-white/60 leading-relaxed ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}>
                    {service.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
