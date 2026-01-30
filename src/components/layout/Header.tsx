'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Dictionary, Locale } from '@/lib/dictionaries'
import LanguageSwitcher from './LanguageSwitcher'

interface HeaderProps {
  dict: Dictionary
  locale: Locale
}

export default function Header({ dict, locale }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { name: dict.nav.villas, href: `/${locale}/villas` },
    { name: dict.nav.dining, href: `/${locale}/dining` },
    { name: dict.nav.experiences, href: `/${locale}/activities` },
    { name: dict.nav.spa, href: `/${locale}/spa` },
    { name: dict.nav.events, href: `/${locale}/events` },
    { name: dict.nav.contact, href: `/${locale}/contact` },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  return (
    <>
      {/* Skip to main content link - WCAG 2.4.1 */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 
                   focus:z-[100] focus:px-6 focus:py-3 focus:bg-gold-500 focus:text-navy-900 
                   focus:font-bold focus:rounded focus:outline-none focus:ring-2 focus:ring-gold-600"
      >
        Skip to main content
      </a>
      
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-navy-900/95 backdrop-blur-md py-4'
            : 'bg-transparent py-6'
        }`}
        role="banner"
      >
        <div className="container-luxury">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link href={`/${locale}`} className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center"
              >
                <span className="font-display text-2xl md:text-3xl font-light tracking-[0.15em] text-white">
                  AZURE
                </span>
                <span className="text-[10px] md:text-xs tracking-[0.4em] text-gold-400 uppercase mt-0.5">
                  Lagoon
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <motion.nav
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
              aria-label="Main navigation"
            >
              <ul className="flex items-center gap-8">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                  >
                    <Link
                      href={item.href}
                      className="text-white/90 text-sm tracking-[0.1em] uppercase font-body font-light
                               hover:text-gold-400 transition-colors duration-300 link-underline
                               focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 
                               focus:ring-offset-navy-900 rounded px-2 py-1"
                    >
                      {item.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>

            {/* Book Now Button, Language Switcher & Mobile Menu Toggle */}
            <div className="flex items-center gap-4">
              {/* Language Switcher - Desktop */}
              <div className="hidden md:block">
                <LanguageSwitcher locale={locale} />
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Link
                  href={`/${locale}/booking`}
                  className="hidden md:inline-flex items-center gap-2 px-6 py-2.5
                           border-2 border-gold-500 bg-gold-500 text-navy-900 text-xs tracking-[0.2em] uppercase font-semibold
                           hover:bg-gold-600 hover:border-gold-600 transition-all duration-300
                           focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 
                           focus:ring-offset-navy-900 rounded"
                >
                  {dict.nav.bookNow}
                </Link>
              </motion.div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden relative z-10 p-2 text-white focus:outline-none 
                         focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 
                         focus:ring-offset-navy-900 rounded min-w-[44px] min-h-[44px]"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </motion.div>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-navy-900/98 backdrop-blur-lg"
            />

            {/* Menu Content */}
            <motion.nav
              id="mobile-menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="relative h-full flex flex-col items-center justify-center"
              aria-label="Mobile navigation"
            >
              {/* Decorative Element */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 opacity-5">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#C9A86C"
                    strokeWidth="0.5"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="60"
                    fill="none"
                    stroke="#C9A86C"
                    strokeWidth="0.5"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="40"
                    fill="none"
                    stroke="#C9A86C"
                    strokeWidth="0.5"
                  />
                </svg>
              </div>

              {/* Language Switcher - Mobile */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0 }}
                className="mb-8"
              >
                <LanguageSwitcher locale={locale} />
              </motion.div>

              <ul className="flex flex-col items-center gap-6" role="menu">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    role="none"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="font-display text-3xl text-white/90 tracking-wider
                               hover:text-gold-400 transition-colors duration-300
                               focus:outline-none focus:text-gold-400 focus:ring-2 
                               focus:ring-gold-400 rounded px-4 py-2 min-h-[44px] inline-flex items-center"
                      role="menuitem"
                    >
                      {item.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              {/* Book Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.6 }}
                className="mt-10"
              >
                <Link
                  href={`/${locale}/booking`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-luxury"
                >
                  <span>{dict.hero.cta}</span>
                </Link>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.7 }}
                className="absolute bottom-12 text-center"
              >
                <p className="text-white/40 text-sm tracking-widest uppercase mb-2">
                  {dict.footer.contact}
                </p>
                <a
                  href="tel:+9601234567"
                  className="text-gold-400 text-lg tracking-wider hover:text-gold-300 transition-colors"
                >
                  +960 123 4567
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
