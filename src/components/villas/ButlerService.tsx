'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Clock, Star, Heart, Shield, LucideIcon } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface ButlerServiceProps {
  dict: Dictionary
  locale: Locale
}

const serviceIcons: LucideIcon[] = [Clock, Star, Heart, Shield]

export default function ButlerService({ dict, locale }: ButlerServiceProps) {
  const butler = dict.villasPage.butlerService

  return (
    <section className="section-padding bg-sand-50 overflow-hidden">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2670"
                alt="Butler service"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Overlay Badge */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gold-500 flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-2xl text-white">AL</span>
                  </div>
                  <div>
                    <p className={`text-navy-800 font-display ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
                      {butler.badge.title}
                    </p>
                    <p className={`text-navy-600 ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}>
                      {butler.badge.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold-400/30 -z-10" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Label */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold-500" />
              <span className={`text-gold-500 tracking-[0.3em] uppercase ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
                {butler.tagline}
              </span>
            </div>

            {/* Title */}
            <h2 className="font-display text-display-md text-navy-800 mb-6">
              {butler.title} <span className="italic text-gold-600">{butler.titleHighlight}</span>
            </h2>

            {/* Description */}
            <p className={`text-navy-600 leading-relaxed mb-8 ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
              {butler.description}
            </p>

            {/* Quote */}
            <blockquote className="border-l-2 border-gold-400 pl-6 mb-10">
              <p className={`font-display text-navy-700 italic mb-3 ${locale === 'ko' ? 'text-lg' : 'text-xl'}`}>
                &ldquo;{butler.quote}&rdquo;
              </p>
              <cite className={`text-navy-500 not-italic ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}>
                {butler.quoteAuthor}
              </cite>
            </blockquote>

            {/* Services Grid */}
            <div className="grid grid-cols-2 gap-6">
              {butler.services.map((service, index) => {
                const Icon = serviceIcons[index]
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="group"
                  >
                    <div className="w-12 h-12 bg-sand-100 flex items-center justify-center mb-3 group-hover:bg-gold-500 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-gold-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h4 className={`font-display text-navy-800 mb-1 ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
                      {service.title}
                    </h4>
                    <p className={`text-navy-600 ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}>
                      {service.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
