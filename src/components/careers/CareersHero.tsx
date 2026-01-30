'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function CareersHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section ref={sectionRef} className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2574"
          alt="Team collaboration"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/70 to-navy-900/90" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">
              Join Our Team
            </span>
            <div className="w-12 h-px bg-gold-500" />
          </div>

          <h1 className="font-display text-display-lg text-white mb-6">
            Build your career in{' '}
            <span className="italic text-gold-400">paradise</span>
          </h1>

          <p className="text-white/80 text-xl max-w-2xl mx-auto mb-8">
            Join a team of passionate professionals dedicated to creating
            extraordinary experiences in one of the world&apos;s most beautiful destinations.
          </p>

          <a href="#positions" className="btn-luxury-filled">
            <span>View Open Positions</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
