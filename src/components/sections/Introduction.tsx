'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Dictionary } from '@/lib/dictionaries'

interface IntroductionProps {
  dict: Dictionary
}

export default function Introduction({ dict }: IntroductionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.3], [60, 0])

  const stats = [
    { value: dict.intro.stats.villas.value, label: dict.intro.stats.villas.label },
    { value: dict.intro.stats.rating.value, label: dict.intro.stats.rating.label },
    { value: dict.intro.stats.butler.value, label: dict.intro.stats.butler.label },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative section-padding bg-sand-50 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" className="absolute inset-0">
          <pattern
            id="diagonal-lines"
            patternUnits="userSpaceOnUse"
            width="40"
            height="40"
          >
            <path
              d="M-10,10 l20,-20 M0,40 l40,-40 M30,50 l20,-20"
              stroke="#0F1C30"
              strokeWidth="0.5"
              fill="none"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#diagonal-lines)" />
        </svg>
      </div>

      <motion.div
        style={{ opacity, y }}
        className="container-luxury relative z-10"
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Decorative Top Element */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-12"
          >
            <svg width="60" height="60" viewBox="0 0 60 60" className="text-gold-400">
              <circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="30" cy="30" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="30" cy="30" r="3" fill="currentColor" />
              <line x1="30" y1="5" x2="30" y2="15" stroke="currentColor" strokeWidth="0.5" />
              <line x1="30" y1="45" x2="30" y2="55" stroke="currentColor" strokeWidth="0.5" />
              <line x1="5" y1="30" x2="15" y2="30" stroke="currentColor" strokeWidth="0.5" />
              <line x1="45" y1="30" x2="55" y2="30" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </motion.div>

          {/* Main Quote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-display text-display-md text-navy-800 mb-8 leading-relaxed">
              <span className="text-gold-500 text-6xl md:text-7xl font-light leading-none">
                {dict.intro.title.charAt(0)}
              </span>
              <span className="italic">{dict.intro.title.slice(1)}</span>
            </h2>
          </motion.div>

          {/* Separator */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-24 h-px bg-gold-400 mx-auto my-10"
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-navy-600 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light"
          >
            {dict.intro.description}
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-sand-200"
          >
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="font-display text-4xl md:text-5xl text-gold-500 mb-2"
                >
                  {stat.value}
                </motion.div>
                <div className="text-navy-500 text-xs tracking-[0.2em] uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-12 left-12 w-24 h-24 opacity-10">
        <svg viewBox="0 0 100 100" className="w-full h-full text-gold-500">
          <path d="M0 0 L30 0 L30 5 L5 5 L5 30 L0 30 Z" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-12 right-12 w-24 h-24 opacity-10 rotate-180">
        <svg viewBox="0 0 100 100" className="w-full h-full text-gold-500">
          <path d="M0 0 L30 0 L30 5 L5 5 L5 30 L0 30 Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  )
}
