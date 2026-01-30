'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'

interface FooterProps {
  dict: Dictionary
  locale: Locale
}

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
  { name: 'Youtube', icon: Youtube, href: 'https://youtube.com' },
]

export default function Footer({ dict, locale }: FooterProps) {
  const footerLinks = {
    explore: [
      { name: dict.footer.links.villas, href: `/${locale}/villas` },
      { name: dict.footer.links.dining, href: `/${locale}/dining` },
      { name: dict.footer.links.spa, href: `/${locale}/spa` },
      { name: dict.footer.links.experiences, href: `/${locale}/activities` },
    ],
    discover: [
      { name: dict.footer.links.about, href: `/${locale}/about` },
      { name: dict.footer.links.sustainability, href: `/${locale}/sustainability` },
      { name: dict.footer.links.careers, href: `/${locale}/careers` },
      { name: dict.footer.links.press, href: `/${locale}/press` },
    ],
    connect: [
      { name: dict.footer.links.contact, href: `/${locale}/contact` },
      { name: dict.footer.links.bookNow, href: `/${locale}/booking` },
      { name: dict.footer.links.giftCards, href: `/${locale}/gift-cards` },
      { name: dict.footer.links.newsletter, href: `/${locale}/newsletter` },
    ],
  }

  return (
    <footer className="relative bg-navy-900 text-white overflow-hidden">
      {/* Wave Divider */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[99%]">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
            fill="#0F1C30"
          />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="container-luxury section-padding-sm">
        {/* Top Section - Logo and Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Link href={`/${locale}`} className="inline-block mb-6">
            <span className="font-display text-4xl md:text-5xl font-light tracking-[0.15em] text-white">
              AZURE
            </span>
            <span className="block text-sm tracking-[0.5em] text-gold-400 uppercase mt-1">
              Lagoon
            </span>
          </Link>
          <p className="font-display text-xl md:text-2xl text-white/60 italic max-w-xl mx-auto">
            {dict.footer.tagline}
          </p>
        </motion.div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Explore */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-6 font-body">
              {dict.footer.explore}
            </h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-gold-400 transition-colors duration-300
                             text-sm tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Discover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-6 font-body">
              {dict.footer.discover}
            </h4>
            <ul className="space-y-3">
              {footerLinks.discover.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-gold-400 transition-colors duration-300
                             text-sm tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-6 font-body">
              {dict.footer.connect}
            </h4>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-gold-400 transition-colors duration-300
                             text-sm tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-6 font-body">
              {dict.footer.contact}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 mt-1 flex-shrink-0" />
                <span className="text-white/70 text-sm leading-relaxed">
                  {dict.footer.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href="tel:010-4708-0150"
                  className="text-white/70 hover:text-gold-400 transition-colors text-sm"
                >
                  010-4708-0150
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href="mailto:withstudiogroup@gmail.com"
                  className="text-white/70 hover:text-gold-400 transition-colors text-sm"
                >
                  withstudiogroup@gmail.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center gap-6 mb-12"
        >
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center
                       text-white/60 hover:text-gold-400 hover:border-gold-400
                       transition-all duration-300"
              aria-label={social.name}
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs">
          <p>{dict.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link href={`/${locale}/privacy`} className="hover:text-gold-400 transition-colors">
              {dict.footer.privacy}
            </Link>
            <Link href={`/${locale}/terms`} className="hover:text-gold-400 transition-colors">
              {dict.footer.terms}
            </Link>
            <Link href={`/${locale}/cookies`} className="hover:text-gold-400 transition-colors">
              {dict.footer.cookies}
            </Link>
          </div>
        </div>

        {/* Awards/Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center items-center gap-8 mt-12 opacity-50"
        >
          <div className="text-center">
            <div className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-1">
              Forbes Travel Guide
            </div>
            <div className="text-gold-400 text-sm tracking-widest">
              ★ ★ ★ ★ ★
            </div>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div className="text-center">
            <div className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-1">
              World Travel Awards
            </div>
            <div className="text-gold-400 text-xs tracking-wider">
              2024 Winner
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <path
            d="M100 0 L100 200 M0 100 L200 100"
            stroke="#C9A86C"
            strokeWidth="0.5"
            fill="none"
          />
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="#C9A86C"
            strokeWidth="0.5"
          />
        </svg>
      </div>
    </footer>
  )
}
