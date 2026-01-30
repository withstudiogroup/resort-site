'use client'

import { motion } from 'framer-motion'
import { Award, Star, Trophy, Crown } from 'lucide-react'

const awards = [
  {
    icon: Star,
    title: 'Forbes Travel Guide',
    award: 'Five-Star Rating',
    year: '2020-2024',
    description: 'Consecutive five-star recognition for exceptional service and luxury.',
  },
  {
    icon: Trophy,
    title: 'World Travel Awards',
    award: "Maldives' Leading Resort",
    year: '2023, 2024',
    description: "Recognized as the Maldives' premier luxury destination.",
  },
  {
    icon: Award,
    title: 'Condé Nast Traveler',
    award: "Readers' Choice Award",
    year: '2022-2024',
    description: 'Top 10 Resorts in the Indian Ocean for three consecutive years.',
  },
  {
    icon: Crown,
    title: 'Travel + Leisure',
    award: "World's Best Awards",
    year: '2024',
    description: 'Featured in the Top 25 Resort Hotels in Asia.',
  },
]

export default function AboutAwards() {
  return (
    <section className="py-24 bg-sand-50">
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
            Recognition
          </span>
          <h2 className="font-display text-display-md text-navy-800 mt-4 mb-6">
            Awards & <span className="italic text-gold-600">Accolades</span>
          </h2>
          <p className="text-navy-600 text-lg max-w-2xl mx-auto">
            Our commitment to excellence has been recognized by the world&apos;s most
            prestigious travel publications and organizations.
          </p>
        </motion.div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {awards.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 shadow-luxury flex gap-6"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gold-500/10 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-gold-500" />
                </div>
              </div>
              <div>
                <p className="text-gold-600 text-xs tracking-wider uppercase mb-1">
                  {item.year}
                </p>
                <h3 className="font-display text-xl text-navy-800 mb-1">
                  {item.title}
                </h3>
                <p className="text-navy-600 font-medium mb-2">{item.award}</p>
                <p className="text-navy-500 text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
