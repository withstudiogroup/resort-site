'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Target, Download } from 'lucide-react'

const sports = [
  'Tennis Court',
  'Padel Courts',
  'Squash Court',
  'Climbing Wall',
  'Technogym',
  'Football Pitch',
  'Yoga Pavilion',
  'Personal Training',
]

export default function SportsGolf() {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-luxury">
        {/* Sports Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?q=80&w=2670"
                alt="Tennis court"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-gold-400/30 -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold-500" />
              <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
                Fitness & Sports
              </span>
            </div>
            <h2 className="font-display text-display-md text-navy-800 mb-6">
              Embrace your <span className="italic text-gold-600">sport</span>
            </h2>
            <p className="text-navy-600 text-lg leading-relaxed mb-8">
              Sports and fitness facilities include a covered tennis court, two
              padel courts, as well as a squash court, climbing wall, a state of
              the art &apos;Technogym&apos; and even a football pitch. Personal yoga and
              meditation sessions are held in the elevated yoga pavilion.
            </p>

            {/* Sports Grid */}
            <div className="grid grid-cols-2 gap-3">
              {sports.map((sport, index) => (
                <motion.div
                  key={sport}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-center gap-2 text-navy-600"
                >
                  <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                  <span className="text-sm">{sport}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Golf Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:order-2"
          >
            <div className="flex items-center gap-4 mb-6">
              <Target className="w-5 h-5 text-gold-500" />
              <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
                Golf Academy
              </span>
            </div>
            <h2 className="font-display text-display-md text-navy-800 mb-6">
              <span className="italic text-gold-600">Golf,</span> learn from the{' '}
              <span className="italic text-gold-600">masters</span>
            </h2>
            <p className="text-navy-600 text-lg leading-relaxed mb-6">
              Designed by José María Olazábal, renowned for his short game prowess,
              Azure Lagoon Golf Academy is a unique golfing experience. The studio
              offers one-on-one tuition with PGA professionals aided by the latest
              swing analysis technology.
            </p>
            <p className="text-navy-600 leading-relaxed mb-8">
              Our Trackman simulator allows you to play the world&apos;s most famous
              courses, from Pebble Beach to St Andrews, all while enjoying the
              stunning backdrop of the Indian Ocean.
            </p>

            <div className="flex items-center gap-4">
              <a href="/contact" className="btn-luxury">
                <span>Book a Lesson</span>
              </a>
              <a
                href="/golf-brochure.pdf"
                className="inline-flex items-center gap-2 text-navy-500 text-sm tracking-wider uppercase hover:text-gold-500 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Brochure</span>
              </a>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:order-1"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2670"
                alt="Golf course"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -top-4 -left-4 w-32 h-32 border border-gold-400/30 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
