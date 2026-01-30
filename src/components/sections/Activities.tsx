'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface ActivitiesProps {
  dict: Dictionary
  locale: Locale
}

const activityImages = [
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2574',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2670',
  'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=2670',
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2670',
  'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?q=80&w=2670',
  'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2670',
]

export default function Activities({ dict, locale }: ActivitiesProps) {
  const activities = dict.activities.items

  return (
    <section className="relative section-padding bg-white overflow-hidden">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="container-luxury text-center mb-16"
      >
        <span className="text-gold-500 text-xs tracking-[0.3em] uppercase block mb-4">
          {dict.activities.sectionLabel}
        </span>
        <h2 className="font-display text-display-md text-navy-800 mb-6">
          {dict.activities.title}
        </h2>
        <p className="text-navy-600 max-w-2xl mx-auto">
          {dict.activities.description}
        </p>
      </motion.div>

      {/* Masonry Grid */}
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity, index) => (
            <motion.article
              key={activity.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden ${
                activity.size === 'large'
                  ? 'lg:row-span-2'
                  : activity.size === 'medium'
                  ? 'lg:col-span-1'
                  : ''
              }`}
            >
              <Link href={`/${locale}${activity.link}`} className="block">
                <div
                  className={`relative overflow-hidden ${
                    activity.size === 'large'
                      ? 'aspect-[3/4]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <Image
                    src={activityImages[index]}
                    alt={activity.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent" />

                  {/* Gold Tint on Hover */}
                  <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/10 transition-colors duration-500" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
                    {/* Category */}
                    <span className="text-gold-400 text-xs tracking-[0.2em] uppercase mb-2">
                      {activity.category}
                    </span>

                    {/* Title */}
                    <h3 className="font-display text-2xl md:text-3xl text-white mb-2 group-hover:text-gold-300 transition-colors duration-300">
                      {activity.title}
                    </h3>

                    {/* Description */}
                    <p className="text-white/70 text-sm">
                      {activity.description}
                    </p>

                    {/* Arrow indicator */}
                    <div className="absolute top-6 right-6 w-10 h-10 border border-white/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Corner Decoration */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-white/0 group-hover:border-gold-400/50 transition-colors duration-500" />
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-white/0 group-hover:border-gold-400/50 transition-colors duration-500" />
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>

      {/* View All CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center mt-16"
      >
        <Link href={`/${locale}/activities`} className="btn-luxury-filled inline-flex">
          <span>{dict.activities.cta}</span>
        </Link>
      </motion.div>

      {/* Background Decorations */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 opacity-[0.02]">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <path
            d="M100 0 C155 0 200 45 200 100 C200 155 155 200 100 200 C45 200 0 155 0 100 C0 45 45 0 100 0"
            fill="none"
            stroke="#0F1C30"
            strokeWidth="1"
          />
          <path
            d="M100 20 C143 20 180 57 180 100 C180 143 143 180 100 180 C57 180 20 143 20 100 C20 57 57 20 100 20"
            fill="none"
            stroke="#0F1C30"
            strokeWidth="1"
          />
        </svg>
      </div>
    </section>
  )
}
