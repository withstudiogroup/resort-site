'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function AboutStory() {
  return (
    <section className="py-24 bg-sand-50 overflow-hidden">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1540202404-a2f29016b523?q=80&w=2633"
                alt="Resort founders"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-64 overflow-hidden border-4 border-white shadow-luxury hidden md:block">
              <Image
                src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2565"
                alt="Maldives sunset"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>
            <div className="absolute -top-4 -left-4 w-24 h-24 border border-gold-400/30" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
              Since 2015
            </span>
            <h2 className="font-display text-display-md text-navy-800 mt-4 mb-6">
              A passion for <span className="italic text-gold-600">perfection</span>
            </h2>
            <div className="space-y-6 text-navy-600 leading-relaxed">
              <p>
                Azure Lagoon was born from a simple yet profound vision: to create a place
                where the natural beauty of the Maldives could be experienced in its purest
                form, enhanced by thoughtful luxury that never overshadows the destination.
              </p>
              <p>
                Our founders, Elena and Marcus Laurent, first visited the Maldives in 2010
                and were captivated by its pristine waters, vibrant marine life, and the
                warm hospitality of the Maldivian people. They dreamed of sharing this
                paradise with the world, creating a sanctuary that would honor the
                environment while offering an unparalleled guest experience.
              </p>
              <p>
                Five years of meticulous planning and sustainable construction followed,
                with every decision guided by our commitment to environmental stewardship
                and authentic luxury. In 2015, Azure Lagoon welcomed its first guests,
                and our journey of creating extraordinary memories began.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-10 pt-8 border-t border-sand-200">
              <p className="font-display text-2xl text-navy-800 italic mb-2">
                &ldquo;Our dream became a sanctuary for dreamers.&rdquo;
              </p>
              <p className="text-navy-500 text-sm">
                — Elena & Marcus Laurent, Founders
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
