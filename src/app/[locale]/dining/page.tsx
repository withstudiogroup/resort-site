'use client'

import { useParams } from 'next/navigation'
import DiningHero from '@/components/dining/DiningHero'
import DiningIntro from '@/components/dining/DiningIntro'
import Restaurants from '@/components/dining/Restaurants'
import DestinationDining from '@/components/dining/DestinationDining'
import { getDictionary, Locale } from '@/lib/dictionaries'

export default function DiningPage() {
  const params = useParams()
  const locale = (params.locale as Locale) || 'en'
  const dict = getDictionary(locale)

  return (
    <>
      <DiningHero dict={dict} locale={locale} />
      <DiningIntro dict={dict} locale={locale} />
      <Restaurants dict={dict} locale={locale} />
      <DestinationDining dict={dict} locale={locale} />
    </>
  )
}
