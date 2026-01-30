import { getDictionary, Locale } from '@/lib/dictionaries'
import Hero from '@/components/sections/Hero'
import Introduction from '@/components/sections/Introduction'
import VillasPreview from '@/components/sections/VillasPreview'
import Experience from '@/components/sections/Experience'
import Activities from '@/components/sections/Activities'
import Quote from '@/components/sections/Quote'

export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return (
    <>
      <Hero dict={dict} locale={locale} />
      <Introduction dict={dict} />
      <VillasPreview dict={dict} locale={locale} />
      <Experience dict={dict} />
      <Activities dict={dict} locale={locale} />
      <Quote dict={dict} />
    </>
  )
}
