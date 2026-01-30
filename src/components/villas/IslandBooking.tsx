'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Sparkles, Users, Home, Calendar } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface IslandBookingProps {
  dict: Dictionary
  locale: Locale
}

export default function IslandBooking({ dict, locale }: IslandBookingProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])
  const island = dict.villasPage.islandBooking

  return (
    <section ref={sectionRef} className="relative min-h-[80vh] overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2565"
          alt="Aerial view of private island"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-900/60" />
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
                {island.tagline}
              </span>
            </div>

            {/* Title */}
            <h2 className="font-display text-display-md text-white mb-6">
              {island.title} <span className="italic text-gold-400">{island.titleHighlight1}</span>{' '}
              {island.titleMiddle}{' '}
              <span className="italic text-gold-400">{island.titleHighlight2}</span>
            </h2>

            {/* Description */}
            <p className={`text-white/80 leading-relaxed mb-8 ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
              {island.description}
            </p>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6 mb-10">
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-3 border border-gold-400/30 flex items-center justify-center">
                  <Home className="w-6 h-6 text-gold-400" />
                </div>
                <div className="text-white font-display text-2xl mb-1">{island.features.villas.value}</div>
                <div className={`text-white/60 tracking-wider uppercase ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
                  {island.features.villas.label}
                </div>
              </div>
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-3 border border-gold-400/30 flex items-center justify-center">
                  <Users className="w-6 h-6 text-gold-400" />
                </div>
                <div className="text-white font-display text-2xl mb-1">{island.features.guests.value}</div>
                <div className={`text-white/60 tracking-wider uppercase ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
                  {island.features.guests.label}
                </div>
              </div>
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-3 border border-gold-400/30 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-gold-400" />
                </div>
                <div className="text-white font-display text-2xl mb-1">{island.features.nights.value}</div>
                <div className={`text-white/60 tracking-wider uppercase ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
                  {island.features.nights.label}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-4">
              <a href={`/${locale}/contact`} className="btn-luxury-filled">
                <span>{island.enquireNow}</span>
              </a>
              <a
                href="/island-brochure.pdf"
                className={`text-white/70 tracking-wider uppercase hover:text-gold-400 transition-colors link-underline ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}
              >
                {island.downloadBrochure}
              </a>
            </div>
          </motion.div>

          {/* Right - Highlights Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12">
              <h3 className={`font-display text-white mb-6 ${locale === 'ko' ? 'text-xl' : 'text-2xl'}`}>
                {island.whatsIncluded}
              </h3>
              <ul className="space-y-4">
                {island.includedItems.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                    className={`flex items-start gap-3 text-white/80 ${locale === 'ko' ? 'text-sm' : ''}`}
                  >
                    <span className="w-1.5 h-1.5 bg-gold-400 rounded-full mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Price Indication */}
              <div className="mt-8 pt-8 border-t border-white/20">
                <p className={`text-white/60 mb-2 ${locale === 'ko' ? 'text-xs' : 'text-sm'}`}>
                  {island.priceLabel}
                </p>
                <p className={`text-white font-display ${locale === 'ko' ? 'text-2xl' : 'text-3xl'}`}>
                  {island.priceValue}
                </p>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-gold-400/30 -z-10" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-gold-400/30 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
