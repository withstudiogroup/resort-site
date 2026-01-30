'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  Home,
  Utensils,
  Heart,
  GraduationCap,
  Plane,
  Gift,
  Users,
  Sparkles,
} from 'lucide-react'

const benefits = [
  {
    icon: Home,
    title: 'Staff Accommodation',
    description: 'Comfortable, fully-furnished housing with modern amenities on the island.',
  },
  {
    icon: Utensils,
    title: 'Meals Provided',
    description: 'Three nutritious meals daily at our dedicated staff restaurant.',
  },
  {
    icon: Heart,
    title: 'Health Insurance',
    description: 'Comprehensive medical coverage for you and your family.',
  },
  {
    icon: GraduationCap,
    title: 'Career Development',
    description: 'Training programs, certifications, and clear paths for advancement.',
  },
  {
    icon: Plane,
    title: 'Annual Leave & Travel',
    description: 'Generous paid leave with travel allowances to visit home.',
  },
  {
    icon: Gift,
    title: 'Service Charge',
    description: 'Monthly service charge distribution on top of competitive salary.',
  },
  {
    icon: Users,
    title: 'Team Activities',
    description: 'Regular social events, sports, and team-building activities.',
  },
  {
    icon: Sparkles,
    title: 'Staff Discounts',
    description: 'Special rates on F&B, spa treatments, and family visits.',
  },
]

export default function CareersBenefits() {
  return (
    <section className="py-24 bg-sand-50">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
              Why Azure Lagoon
            </span>
            <h2 className="font-display text-display-md text-navy-800 mt-4 mb-6">
              More than a job, <span className="italic text-gold-600">a lifestyle</span>
            </h2>
            <p className="text-navy-600 text-lg leading-relaxed mb-10">
              Working at Azure Lagoon means becoming part of a close-knit family
              in an extraordinary setting. We believe in taking care of our team
              as well as we take care of our guests.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex gap-3"
                >
                  <benefit.icon className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-navy-800 font-medium text-sm mb-1">
                      {benefit.title}
                    </h4>
                    <p className="text-navy-500 text-xs leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2670"
                alt="Happy team members"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-gold-500 text-white p-6">
              <div className="font-display text-4xl mb-1">350+</div>
              <div className="text-sm opacity-90">Team Members</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
