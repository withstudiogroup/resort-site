'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Waves } from 'lucide-react'

const waterActivities = [
  {
    image: 'https://images.unsplash.com/photo-1530053969600-caed2596d242?q=80&w=2574',
    title: 'Jet Skiing',
  },
  {
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=2670',
    title: 'Surfing',
  },
  {
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2670',
    title: 'Snorkeling',
  },
  {
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2670',
    title: 'Paddleboarding',
  },
  {
    image: 'https://images.unsplash.com/photo-1583779657347-f02fe0e80505?q=80&w=2574',
    title: 'Parasailing',
  },
  {
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?q=80&w=2670',
    title: 'Kayaking',
  },
]

export default function WaterSports() {
  return (
    <section className="section-padding bg-sand-50">
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <Waves className="w-5 h-5 text-gold-500" />
            <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
              Water Adventures
            </span>
          </div>
          <h2 className="font-display text-display-md text-navy-800 mb-6">
            <span className="italic text-gold-600">Challenge</span> the{' '}
            <span className="italic text-gold-600">sea</span>
          </h2>
          <p className="text-navy-600 text-lg leading-relaxed">
            Azure Lagoon houses some of the newest hi-tech water sport toys and
            equipment, from flyboarding and hoverboarding, to electric foil surf
            boards and the latest tandem jetovator, as well as a complete range
            of exciting towables for children and families to enjoy.
          </p>
        </motion.div>

        {/* Activities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {waterActivities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-square overflow-hidden"
            >
              <Image
                src={activity.image}
                alt={activity.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-display text-lg text-white group-hover:text-gold-400 transition-colors">
                  {activity.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
