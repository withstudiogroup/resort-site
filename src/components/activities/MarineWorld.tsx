'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Anchor, Download } from 'lucide-react'

export default function MarineWorld() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])

  return (
    <section ref={sectionRef} className="relative min-h-[90vh] overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2670"
          alt="Underwater world"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/60 to-navy-900/90" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container-luxury section-padding">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Label */}
            <div className="flex items-center gap-4 mb-6">
              <Anchor className="w-5 h-5 text-gold-400" />
              <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">
                Diving & Marine
              </span>
            </div>

            {/* Title */}
            <h2 className="font-display text-display-md text-white mb-8">
              Our secret <span className="italic text-gold-400">world</span>
            </h2>

            {/* Description */}
            <p className="text-white/80 text-xl leading-relaxed mb-6">
              The untouched Noonu atoll is home to numerous exotic dive sites
              featuring shark cleaning stations, dramatic swim-throughs and
              elusive Eagle Rays.
            </p>

            <p className="text-white/70 text-lg leading-relaxed mb-8">
              A dedicated marine biology team oversees the development of one of
              the largest coral restoration programmes in the Maldives, and guests
              can arrange an immersive tour of the coral garden as well as discover
              the fascinating hidden-gems located within the house reef. The
              well-equipped dive shop offers PADI certification from beginner
              through to dive master levels.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6 mb-10">
              {[
                { number: '30+', label: 'Dive Sites' },
                { number: 'PADI', label: 'Certified' },
                { number: '1000+', label: 'Coral Species' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="text-center border border-white/20 p-6"
                >
                  <div className="font-display text-3xl text-gold-400 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-white/60 text-sm uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-4">
              <a href="/contact" className="btn-luxury-filled">
                <span>Book a Dive</span>
              </a>
              <a
                href="/recreation-brochure.pdf"
                className="inline-flex items-center gap-2 text-white/70 text-sm tracking-wider uppercase hover:text-gold-400 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Recreation Brochure</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Image Cards */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute bottom-16 right-16 hidden xl:block"
      >
        <div className="relative">
          <div className="w-64 h-80 overflow-hidden border-4 border-white/20">
            <Image
              src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2670"
              alt="Coral reef"
              fill
              className="object-cover"
              sizes="256px"
            />
          </div>
          <div className="absolute -top-8 -left-8 w-48 h-64 overflow-hidden border-4 border-white/20 -z-10">
            <Image
              src="https://images.unsplash.com/photo-1583212292454-1fe6229603b7?q=80&w=2574"
              alt="Sea turtle"
              fill
              className="object-cover"
              sizes="192px"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
