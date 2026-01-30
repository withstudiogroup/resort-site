'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface DiningIntroProps {
  dict: Dictionary
  locale: Locale
}

export default function DiningIntro({ dict, locale }: DiningIntroProps) {
  const dining = dict.dining

  return (
    <section className="section-padding bg-sand-50 relative overflow-hidden">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Label */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold-500" />
              <span className={`text-gold-500 tracking-[0.3em] uppercase ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
                {dining.tagline}
              </span>
            </div>

            {/* Title */}
            <h2 className="font-display text-display-md text-navy-800 mb-8">
              <span className="italic text-gold-600">{dining.introTitle}</span> {dining.introTitleHighlight}
            </h2>

            {/* Quote */}
            <blockquote className="border-l-2 border-gold-400 pl-6 mb-8">
              <p className={`font-display text-navy-700 italic leading-relaxed mb-4 ${locale === 'ko' ? 'text-xl' : 'text-2xl'}`}>
                &ldquo;{dining.chefQuote}&rdquo;
              </p>
              <cite className={`text-navy-500 not-italic block ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}>
                {dining.chefQuoteAuthor}
              </cite>
            </blockquote>

            {/* Description */}
            <p className={`text-navy-600 leading-relaxed ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
              {dining.description}
            </p>
          </motion.div>

          {/* Right - Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=2574"
                    alt="Gourmet dish"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=2580"
                    alt="Breakfast"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2680"
                    alt="Fresh salad"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=2581"
                    alt="Pizza"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>

            {/* Decorative Frame */}
            <div className="absolute -top-4 -right-4 w-32 h-32 border border-gold-400/30 -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-gold-400/30 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
