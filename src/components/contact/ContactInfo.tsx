'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Plane, MessageCircle } from 'lucide-react'

const contactMethods = [
  {
    icon: Phone,
    title: 'Phone',
    primary: '010-4708-0150',
    secondary: 'Direct Line',
    note: '24/7 Reservations',
    href: 'tel:010-4708-0150',
  },
  {
    icon: Mail,
    title: 'Email',
    primary: 'withstudiogroup@gmail.com',
    secondary: 'General Inquiries',
    note: 'Response within 24 hours',
    href: 'mailto:withstudiogroup@gmail.com',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    primary: '010-4708-0150',
    secondary: 'Chat with us',
    note: 'Quick responses',
    href: 'https://wa.me/821047080150',
  },
]

const officeHours = [
  { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM (KST)' },
  { day: 'Saturday', hours: '10:00 AM - 4:00 PM (KST)' },
  { day: 'Sunday', hours: 'Closed (Email support available)' },
]

export default function ContactInfo() {
  return (
    <section className="py-24 bg-sand-50">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Methods */}
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.title}
              href={method.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 shadow-luxury hover:shadow-xl transition-all duration-300 group"
            >
              <method.icon className="w-8 h-8 text-gold-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-xl text-navy-800 mb-4">
                {method.title}
              </h3>
              <p className="text-navy-700 font-medium mb-1">{method.primary}</p>
              <p className="text-navy-500 text-sm mb-4">{method.secondary}</p>
              <p className="text-gold-600 text-xs tracking-wider uppercase">
                {method.note}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Location & Hours */}
        <div className="grid lg:grid-cols-2 gap-8 mt-16">
          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-navy-900 p-10 text-white"
          >
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-6 h-6 text-gold-400" />
              <h3 className="font-display text-2xl">Our Location</h3>
            </div>
            <div className="space-y-4 mb-8">
              <p className="text-white/80">
                Azure Lagoon Resort<br />
                전라남도 함평군 함장로 5730-37<br />
                Republic of Korea
              </p>
              <p className="text-white/60 text-sm">
                withstudiogroup@gmail.com
              </p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white/10 rounded">
              <Plane className="w-5 h-5 text-gold-400 mt-0.5" />
              <div>
                <p className="text-white font-medium mb-1">Getting Here</p>
                <p className="text-white/70 text-sm">
                  Located in the serene Hampyeong region of Jeollanam-do.
                  Complimentary shuttle service available from nearby stations.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Office Hours */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-10 shadow-luxury"
          >
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-6 h-6 text-gold-500" />
              <h3 className="font-display text-2xl text-navy-800">Office Hours</h3>
            </div>
            <p className="text-navy-600 mb-6">
              Reservations Office
            </p>
            <div className="space-y-4">
              {officeHours.map((schedule) => (
                <div
                  key={schedule.day}
                  className="flex justify-between items-center py-3 border-b border-sand-200 last:border-0"
                >
                  <span className="text-navy-700">{schedule.day}</span>
                  <span className="text-navy-500 text-sm">{schedule.hours}</span>
                </div>
              ))}
            </div>
            <p className="text-gold-600 text-sm mt-6">
              * Resort reception is available 24/7 for in-house guests
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
