'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, Briefcase, Users, Sparkles } from 'lucide-react'

const eventTypes = [
  {
    icon: Heart,
    title: 'Weddings',
    subtitle: 'Say "I do" in paradise',
    description:
      'Exchange vows on pristine beaches, beneath swaying palms, or in our elegant overwater pavilion. Our dedicated wedding planners will craft every detail of your dream celebration.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2670',
    features: ['Beach Ceremonies', 'Overwater Pavilion', 'Sunset Receptions', 'Honeymoon Suites'],
  },
  {
    icon: Briefcase,
    title: 'Corporate Events',
    subtitle: 'Where business meets inspiration',
    description:
      'Elevate your corporate gatherings in an unparalleled setting. From executive retreats to team-building adventures, we provide world-class facilities and service.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=2670',
    features: ['Conference Facilities', 'Team Building', 'Executive Dining', 'Incentive Programs'],
  },
  {
    icon: Users,
    title: 'Private Celebrations',
    subtitle: 'Milestone moments, perfectly crafted',
    description:
      'Birthdays, anniversaries, family reunions—celebrate life\'s precious moments surrounded by loved ones in complete privacy and luxury.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=2670',
    features: ['Birthday Parties', 'Anniversary Dinners', 'Family Reunions', 'Graduation Celebrations'],
  },
  {
    icon: Sparkles,
    title: 'Exclusive Buyouts',
    subtitle: 'The entire island, yours alone',
    description:
      'For the ultimate in privacy and exclusivity, reserve the entire island for your event. Every villa, every restaurant, every experience—exclusively yours.',
    image: 'https://images.unsplash.com/photo-1514222709107-a180c68d72b4?q=80&w=2574',
    features: ['47 Villas', 'All Restaurants', 'Complete Privacy', 'Dedicated Staff'],
  },
]

export default function EventTypes() {
  return (
    <section className="py-24 bg-sand-50">
      <div className="container-luxury">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
              Event Services
            </span>
            <div className="w-12 h-px bg-gold-500" />
          </div>
          <h2 className="font-display text-display-md text-navy-800 mb-6">
            Every occasion, <span className="italic text-gold-600">elevated</span>
          </h2>
          <p className="text-navy-600 text-lg max-w-2xl mx-auto">
            From intimate gatherings to grand celebrations, our expert team transforms
            your vision into an unforgettable reality.
          </p>
        </motion.div>

        {/* Event Cards */}
        <div className="space-y-24">
          {eventTypes.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div
                  className={`absolute -bottom-4 ${
                    index % 2 === 1 ? '-left-4' : '-right-4'
                  } w-32 h-32 border border-gold-400/30 -z-10`}
                />
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="flex items-center gap-3 mb-4">
                  <event.icon className="w-6 h-6 text-gold-500" />
                  <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
                    {event.subtitle}
                  </span>
                </div>
                <h3 className="font-display text-display-sm text-navy-800 mb-6">
                  {event.title}
                </h3>
                <p className="text-navy-600 text-lg leading-relaxed mb-8">
                  {event.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {event.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-navy-600"
                    >
                      <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <a href="/contact" className="btn-luxury">
                  <span>Enquire Now</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
