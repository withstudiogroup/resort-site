'use client'

import { useParams } from 'next/navigation'
import SpaHero from '@/components/spa/SpaHero'
import SpaTreatments from '@/components/spa/SpaTreatments'
import SpaWellness from '@/components/spa/SpaWellness'
import { getDictionary, Locale } from '@/lib/dictionaries'

export default function SpaPage() {
  const params = useParams()
  const locale = (params.locale as Locale) || 'en'
  const dict = getDictionary(locale)

  return (
    <>
      <SpaHero dict={dict} locale={locale} />
      <SpaTreatments dict={dict} locale={locale} />
      <SpaWellness dict={dict} locale={locale} />
    </>
  )
}
