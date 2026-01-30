'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Phone, Mail, Calendar } from 'lucide-react'

export default function EventsCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])

  return (
    <section ref={sectionRef} className="relative min-h-[60vh] overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1545579133-99bb5ab189bd?q=80&w=2670"
          alt="Sunset celebration"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-900/70" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container-luxury section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">
              Start Planning
            </span>
            <h2 className="font-display text-display-md text-white mt-4 mb-6">
              Let&apos;s create something{' '}
              <span className="italic text-gold-400">extraordinary</span>
            </h2>
            <p className="text-white/80 text-lg mb-10">
              Our dedicated events team is ready to bring your vision to life.
              Contact us to begin planning your unforgettable celebration.
            </p>

            {/* Contact Options */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
              <a
                href="tel:+9601234567"
                className="flex items-center gap-3 text-white hover:text-gold-400 transition-colors"
              >
                <Phone className="w-5 h-5 text-gold-400" />
                <span>+960 123 4567</span>
              </a>
              <span className="hidden sm:block text-white/30">|</span>
              <a
                href="mailto:events@azurelagoon.com"
                className="flex items-center gap-3 text-white hover:text-gold-400 transition-colors"
              >
                <Mail className="w-5 h-5 text-gold-400" />
                <span>events@azurelagoon.com</span>
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/contact" className="btn-luxury-filled">
                <Calendar className="w-4 h-4" />
                <span>Request a Proposal</span>
              </a>
              <a
                href="/events-brochure.pdf"
                className="btn-luxury border-white/30 text-white hover:bg-white hover:text-navy-900"
              >
                <span>Download Brochure</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
