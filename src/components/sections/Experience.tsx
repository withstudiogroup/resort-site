'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Dictionary } from '@/lib/dictionaries'

interface ExperienceProps {
  dict: Dictionary
}

const experienceImages = [
  'https://images.unsplash.com/photo-1596178060810-72f53ce9a65c?q=80&w=2670',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2670',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
}

export default function Experience({ dict }: ExperienceProps) {
  const experiences = dict.experience.items

  return (
    <section className="relative section-padding bg-sand-100 overflow-hidden">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="container-luxury text-center mb-16"
      >
        <span className="text-gold-500 text-xs tracking-[0.3em] uppercase block mb-4">
          {dict.experience.sectionLabel}
        </span>
        <h2 className="font-display text-display-md text-navy-800">
          {dict.experience.title}
        </h2>
      </motion.div>

      {/* Experience Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="container-wide"
      >
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.title}
              variants={itemVariants}
              className="group relative"
            >
              <Link href={exp.link} className="block">
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden mb-6">
                  <Image
                    src={experienceImages[index]}
                    alt={exp.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/10 transition-colors duration-500" />

                  {/* View CTA - Appears on Hover */}
                  <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <span className="inline-flex items-center gap-2 text-white text-sm tracking-wider uppercase">
                      {exp.cta}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Decorative Border */}
                  <div className="absolute inset-4 border border-white/0 group-hover:border-white/20 transition-colors duration-500 pointer-events-none" />
                </div>

                {/* Text Content */}
                <div className="px-2">
                  <span className="text-gold-500 text-xs tracking-[0.2em] uppercase block mb-2">
                    {exp.tagline}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl text-navy-800 mb-3 group-hover:text-gold-600 transition-colors duration-300">
                    {exp.title}
                  </h3>
                  <p className="text-navy-600 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </motion.div>

      {/* Bottom Description */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="container-luxury text-center mt-20"
      >
        <div className="max-w-3xl mx-auto">
          <p className="font-display text-xl md:text-2xl text-navy-700 leading-relaxed">
            <span className="text-gold-500 text-4xl font-light leading-none">
              {dict.experience.bottomText.charAt(0)}
            </span>
            <span className="italic">{dict.experience.bottomText.slice(1)}</span>
          </p>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full text-gold-500">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
    </section>
  )
}
