'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const team = [
  {
    name: 'Elena Laurent',
    role: 'Co-Founder & Creative Director',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2561',
    quote: 'Every detail tells a story.',
  },
  {
    name: 'Marcus Laurent',
    role: 'Co-Founder & CEO',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2670',
    quote: 'Excellence is our standard.',
  },
  {
    name: 'James Chen',
    role: 'General Manager',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574',
    quote: 'Hospitality from the heart.',
  },
  {
    name: 'Aisha Hassan',
    role: 'Director of Guest Experience',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=2574',
    quote: 'Creating moments of magic.',
  },
]

const stats = [
  { number: '350+', label: 'Team Members' },
  { number: '42', label: 'Nationalities' },
  { number: '8.5', label: 'Avg. Years of Service' },
  { number: '96%', label: 'Guest Satisfaction' },
]

export default function AboutTeam() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
            Our People
          </span>
          <h2 className="font-display text-display-md text-navy-800 mt-4 mb-6">
            The heart of <span className="italic text-gold-600">Azure Lagoon</span>
          </h2>
          <p className="text-navy-600 text-lg max-w-2xl mx-auto">
            Our diverse team of hospitality professionals shares one common goal:
            to create unforgettable experiences for every guest.
          </p>
        </motion.div>

        {/* Leadership */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white/90 text-sm italic">&ldquo;{member.quote}&rdquo;</p>
                </div>
              </div>
              <h3 className="font-display text-lg text-navy-800">{member.name}</h3>
              <p className="text-navy-500 text-sm">{member.role}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-sand-100 p-12"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-4xl lg:text-5xl text-gold-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-navy-600 text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
