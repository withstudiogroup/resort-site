'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface VillasHeroProps {
  dict: Dictionary
  locale: Locale
}

export default function VillasHero({ dict, locale }: VillasHeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight * 0.9,
      behavior: 'smooth',
    })
  }

  const stats = [
    dict.villasPage.stats.villas,
    dict.villasPage.stats.categories,
    dict.villasPage.stats.largest,
  ]

  return (
    <section ref={sectionRef} className="relative h-[90vh] min-h-[600px] overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=2673"
          alt="Luxury overwater villas"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/50 via-navy-900/30 to-navy-900/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/40 via-transparent to-navy-900/40" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative h-full flex flex-col items-center justify-center text-center z-10 px-6"
      >
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute top-32 left-1/2 -translate-x-1/2"
        >
          <span className="text-white/60 text-xs tracking-[0.3em] uppercase">
            {dict.villasPage.breadcrumb.split(' / ')[0]} / <span className="text-gold-400">{dict.villasPage.breadcrumb.split(' / ')[1]}</span>
          </span>
        </motion.div>

        {/* Decorative Element */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <svg width="80" height="80" viewBox="0 0 80 80" className="text-gold-400">
            <circle cx="40" cy="40" r="38" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="40" cy="40" r="28" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="40" cy="40" r="18" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="40" cy="40" r="4" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Title - Always English for brand consistency */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-display text-display-xl text-white mb-6"
        >
          {dict.villasPage.heroTitle} <span className="italic text-gold-400">{dict.villasPage.heroHighlight}</span>
        </motion.h1>

        {/* Subtitle - Localized */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={`text-white/80 max-w-2xl font-light tracking-wide ${
            locale === 'ko' ? 'text-base md:text-lg leading-relaxed' : 'text-lg md:text-xl'
          }`}
        >
          {dict.villasPage.heroSubtitle}
        </motion.p>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center gap-8 md:gap-16 mt-12 pt-12 border-t border-white/20"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl md:text-4xl text-gold-400 mb-1">
                {stat.value}
              </div>
              <div className={`text-white/60 tracking-[0.15em] uppercase ${
                locale === 'ko' ? 'text-[10px]' : 'text-xs'
              }`}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={scrollToContent}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
                   text-white/60 hover:text-gold-400 transition-colors"
          aria-label="Scroll to content"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">{dict.villasPage.explore}</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Side Navigation Hints */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-3"
      >
        {dict.villasPage.categories.map((category: string, index: number) => (
          <a
            key={category}
            href={`#${category.toLowerCase()}`}
            className="text-white text-[10px] tracking-[0.2em] uppercase -rotate-90 whitespace-nowrap
                     hover:text-gold-400 transition-colors origin-center"
            style={{ marginTop: index > 0 ? '3rem' : 0 }}
          >
            {category}
          </a>
        ))}
      </motion.div>
    </section>
  )
}
