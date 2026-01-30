'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Users, Utensils, Music } from 'lucide-react'

const venues = [
  {
    name: 'Ocean Pavilion',
    capacity: '200 guests',
    description: 'Our signature overwater venue with 360-degree ocean views',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2698',
  },
  {
    name: 'Beach Garden',
    capacity: '150 guests',
    description: 'Tropical gardens meeting pristine white sand beaches',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2669',
  },
  {
    name: 'Athiri Terrace',
    capacity: '80 guests',
    description: 'Elegant indoor-outdoor space with stunning sunset views',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2670',
  },
  {
    name: 'Private Island',
    capacity: '50 guests',
    description: 'An exclusive sandbank for the most intimate celebrations',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2673',
  },
]

const services = [
  {
    icon: MapPin,
    title: 'Venue Selection',
    description: 'Choose from stunning beachfront, overwater, and garden settings',
  },
  {
    icon: Utensils,
    title: 'Bespoke Catering',
    description: 'Customized menus crafted by our world-class culinary team',
  },
  {
    icon: Music,
    title: 'Entertainment',
    description: 'From traditional Maldivian performances to international DJs',
  },
  {
    icon: Users,
    title: 'Event Planning',
    description: 'Dedicated coordinators to bring your vision to life',
  },
]

export default function EventsVenue() {
  return (
    <section className="py-24 bg-white">
      <div className="container-luxury">
        {/* Venues */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
            Our Venues
          </span>
          <h2 className="font-display text-display-md text-navy-800 mt-4 mb-6">
            Extraordinary <span className="italic text-gold-600">spaces</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {venues.map((venue, index) => (
            <motion.div
              key={venue.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-4">
                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-gold-400 text-xs tracking-wider mb-1">
                    {venue.capacity}
                  </p>
                  <h3 className="font-display text-xl text-white">{venue.name}</h3>
                </div>
              </div>
              <p className="text-navy-600 text-sm">{venue.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-navy-900 p-12 lg:p-16"
        >
          <div className="text-center mb-12">
            <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">
              Full Service
            </span>
            <h3 className="font-display text-display-sm text-white mt-4">
              Everything you need
            </h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <service.icon className="w-8 h-8 text-gold-400 mx-auto mb-4" />
                <h4 className="font-display text-lg text-white mb-2">
                  {service.title}
                </h4>
                <p className="text-white/60 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
