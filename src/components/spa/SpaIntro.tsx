'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function SpaIntro() {
  return (
    <section className="section-padding bg-sand-50 relative overflow-hidden">
      <div className="container-luxury">
        <div className="max-w-4xl mx-auto text-center">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
              Azure Lagoon Spa
            </span>
            <div className="w-12 h-px bg-gold-500" />
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-display-md text-navy-800 mb-8"
          >
            Pure <span className="italic text-gold-600">relaxation</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-navy-600 text-xl leading-relaxed mb-12"
          >
            The serene sea cradles a quiet retreat of private treatment villas and
            a large spa area where time slips away to the gentle rhythm of the waves
            below. In Azure Lagoon Spa, life finds its balance again.
          </motion.p>
        </div>

        {/* Image Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-3 gap-4"
        >
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2670"
              alt="Massage therapy"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden md:mt-12">
            <Image
              src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2670"
              alt="Spa treatment"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2670"
              alt="Relaxation"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
