'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Sparkles, MapPin, Heart, Sunrise, LucideIcon } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface DestinationDiningProps {
  dict: Dictionary
  locale: Locale
}

const destinationIcons: LucideIcon[] = [MapPin, Heart, Sunrise]

export default function DestinationDining({ dict, locale }: DestinationDiningProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])
  const dining = dict.dining

  return (
    <section ref={sectionRef} className="relative min-h-[90vh] overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1540202404-a2f29016b523?q=80&w=2633"
          alt="Destination dining on the beach"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/80 via-navy-900/50 to-navy-900/80" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container-luxury section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Label */}
            <div className="flex items-center gap-4 mb-6">
              <Sparkles className="w-5 h-5 text-gold-400" />
              <span className={`text-gold-400 tracking-[0.3em] uppercase ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
                {dining.destinationDining}
              </span>
            </div>

            {/* Title */}
            <h2 className="font-display text-display-md text-white mb-6">
              <span className="italic text-gold-400">{dining.destinationTitle}</span>{' '}
              {dining.destinationTitleMiddle}{' '}
              <span className="italic text-gold-400">{dining.destinationTitleHighlight}</span>
            </h2>

            {/* Description */}
            <p className={`text-white/80 leading-relaxed mb-10 ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
              {dining.destinationDesc}
            </p>

            {/* Destinations */}
            <div className="space-y-6">
              {dining.destinations.map((dest, index) => {
                const Icon = destinationIcons[index]
                return (
                  <motion.div
                    key={dest.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 border border-gold-400/30 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <h4 className={`font-display text-white mb-1 ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
                        {dest.title}
                      </h4>
                      <p className={`text-white/60 ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}>
                        {dest.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* CTA */}
            <div className="mt-10">
              <a href={`/${locale}/contact`} className="btn-luxury-filled">
                <span>{dining.planExperience}</span>
              </a>
            </div>
          </motion.div>

          {/* Right - Image Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2670"
                  alt="Fine dining experience"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>

              {/* Overlay Card */}
              <div className="absolute -bottom-8 -left-8 bg-white p-8 max-w-xs shadow-2xl">
                <p className={`font-display text-navy-800 italic mb-2 ${locale === 'ko' ? 'text-lg' : 'text-xl'}`}>
                  &ldquo;{dining.testimonialQuote}&rdquo;
                </p>
                <p className={`text-navy-500 ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}>
                  {dining.testimonialAuthor}
                </p>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-full h-full border border-gold-400/30 -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
