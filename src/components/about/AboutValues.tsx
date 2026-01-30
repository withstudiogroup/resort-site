'use client'

import { motion } from 'framer-motion'
import { Heart, Leaf, Star, Users, Shield, Compass } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Heartfelt Hospitality',
    description:
      'Every interaction is infused with genuine warmth and care. We believe true luxury is found in the small moments of thoughtful service.',
  },
  {
    icon: Leaf,
    title: 'Environmental Stewardship',
    description:
      'We are committed to protecting the pristine ecosystem that makes our island so special, from coral restoration to sustainable practices.',
  },
  {
    icon: Star,
    title: 'Uncompromising Excellence',
    description:
      'We pursue perfection in every detail, from the thread count of our linens to the presentation of each culinary creation.',
  },
  {
    icon: Users,
    title: 'Community Connection',
    description:
      'We celebrate and support the local Maldivian community, sharing their culture and traditions with our guests.',
  },
  {
    icon: Shield,
    title: 'Privacy & Discretion',
    description:
      'Your sanctuary is sacred. We ensure complete privacy and discretion for every guest, every moment.',
  },
  {
    icon: Compass,
    title: 'Authentic Experiences',
    description:
      'Beyond luxury lies authenticity. We create experiences that connect you to the true spirit of the Maldives.',
  },
]

export default function AboutValues() {
  return (
    <section className="py-24 bg-navy-900">
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">
            Our Philosophy
          </span>
          <h2 className="font-display text-display-md text-white mt-4 mb-6">
            Values that <span className="italic text-gold-400">guide us</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            These principles shape every decision we make and every experience we create.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 border border-white/10 hover:border-gold-500/30 transition-colors group"
            >
              <value.icon className="w-8 h-8 text-gold-400 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-xl text-white mb-4">
                {value.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
