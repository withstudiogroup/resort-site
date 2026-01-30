'use client'

import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { Locale } from '@/lib/dictionaries'

interface LanguageSwitcherProps {
  locale: Locale
}

const languages = [
  { code: 'en', label: 'EN', fullName: 'English' },
  { code: 'ko', label: '한', fullName: '한국어' },
] as const

export default function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const router = useRouter()
  const pathname = usePathname()

  const switchLanguage = (newLocale: Locale) => {
    // Remove current locale from pathname
    const segments = pathname.split('/')
    segments[1] = newLocale
    const newPath = segments.join('/')

    // Set cookie for locale preference
    document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=31536000`

    router.push(newPath)
  }

  return (
    <div className="flex items-center gap-1">
      <Globe className="w-4 h-4 text-white/60" />
      <div className="flex items-center">
        {languages.map((lang, index) => (
          <motion.button
            key={lang.code}
            onClick={() => switchLanguage(lang.code as Locale)}
            className={`px-2 py-1 text-xs tracking-wider transition-colors duration-300 ${
              locale === lang.code
                ? 'text-gold-400 font-medium'
                : 'text-white/60 hover:text-white'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Switch to ${lang.fullName}`}
          >
            {lang.label}
            {index < languages.length - 1 && (
              <span className="text-white/30 ml-2">|</span>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
