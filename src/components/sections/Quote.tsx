'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Dictionary } from '@/lib/dictionaries'

interface QuoteProps {
  dict: Dictionary
}

export default function Quote({ dict }: QuoteProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[80vh] flex items-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2670"
          alt="Ocean sunset view"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-900/70" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 container-luxury py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Decorative Quote Mark */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 0.2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-gold-400 text-[12rem] font-display leading-none mb-8 -mt-20"
          >
            &ldquo;
          </motion.div>

          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12"
          >
            <p className="font-display text-2xl md:text-3xl lg:text-4xl text-white leading-relaxed italic">
              {dict.quote.text}
            </p>
          </motion.blockquote>

          {/* Author */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col items-center"
          >
            {/* Signature Line */}
            <div className="w-24 h-px bg-gold-400 mb-6" />

            {/* Author Info */}
            <p className="text-white/90 font-display text-xl mb-2">
              {dict.quote.author}
            </p>
            <p className="text-gold-400 text-sm tracking-[0.2em] uppercase">
              {dict.quote.role}
            </p>

            {/* Signature SVG */}
            <motion.svg
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.6 }}
              className="mt-6 w-40 h-16 text-gold-400"
              viewBox="0 0 200 60"
              fill="none"
            >
              <motion.path
                d="M10 40 Q30 10 50 40 T90 40 Q100 30 110 45 Q130 20 150 40 Q170 50 190 30"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.8 }}
              />
            </motion.svg>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-12 left-12 w-20 h-20 border border-white/10 hidden lg:block" />
      <div className="absolute bottom-12 right-12 w-20 h-20 border border-white/10 hidden lg:block" />

      {/* Wave Transition to Footer */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-1">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60L48 65C96 70 192 80 288 85C384 90 480 90 576 85C672 80 768 70 864 65C960 60 1056 60 1152 65C1248 70 1344 80 1392 85L1440 90V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V60Z"
            className="fill-navy-900"
          />
        </svg>
      </div>
    </section>
  )
}
