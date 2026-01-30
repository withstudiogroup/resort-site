'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Compass, Ship, Fish, Sun } from 'lucide-react'

const excursions = [
  {
    icon: Ship,
    title: 'Yacht Cruises',
    description: 'Experience luxury cruises on our private yachts with champagne and gourmet dining.',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=2670',
  },
  {
    icon: Fish,
    title: 'Big Game Fishing',
    description: 'Venture out for an exciting fishing expedition in the deep blue waters.',
    image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?q=80&w=2670',
  },
  {
    icon: Sun,
    title: 'Dolphin Watching',
    description: 'Witness the magical sight of dolphins playing in their natural habitat at sunset.',
    image: 'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?q=80&w=2665',
  },
  {
    icon: Compass,
    title: 'Island Hopping',
    description: 'Discover uninhabited islands and enjoy a lavish picnic on pristine sandbars.',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=2673',
  },
]

export default function Excursions() {
  return (
    <section className="section-padding bg-navy-900">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold-400" />
              <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">
                Excursions
              </span>
            </div>
            <h2 className="font-display text-display-md text-white mb-6">
              Chase new <span className="italic text-gold-400">horizons</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Venture out for big game fishing or a snorkelling trip around an
              untouched reef. Experience a luxury cruise on one of our yachts or
              enjoy a lavish lunch on a deserted island followed by dolphin
              watching at sunset.
            </p>

            {/* Excursion List */}
            <div className="space-y-6">
              {excursions.map((excursion, index) => (
                <motion.div
                  key={excursion.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4 group cursor-pointer"
                >
                  <div className="w-12 h-12 border border-gold-400/30 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500 group-hover:border-gold-500 transition-all duration-300">
                    <excursion.icon className="w-5 h-5 text-gold-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-white mb-1 group-hover:text-gold-400 transition-colors">
                      {excursion.title}
                    </h4>
                    <p className="text-white/50 text-sm">
                      {excursion.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a href="/contact" className="btn-luxury-filled mt-10 inline-block">
              <span>Book an Excursion</span>
            </a>
          </motion.div>

          {/* Right - Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {excursions.map((excursion, index) => (
              <div
                key={excursion.title}
                className={`relative overflow-hidden group ${
                  index === 0 ? 'aspect-[3/4]' : index === 1 ? 'aspect-square mt-8' : index === 2 ? 'aspect-square' : 'aspect-[3/4] mt-8'
                }`}
              >
                <Image
                  src={excursion.image}
                  alt={excursion.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-navy-900/30 group-hover:bg-navy-900/10 transition-colors duration-300" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
