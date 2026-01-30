import { getDictionary, Locale } from '@/lib/dictionaries'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ko' }]
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return {
    title: locale === 'ko'
      ? 'Azure Lagoon | 럭셔리 프라이빗 아일랜드 리조트'
      : 'Azure Lagoon | Luxury Private Island Resort',
    description: dict.hero.slides[0].subtitle,
    openGraph: {
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return (
    <>
      <Header dict={dict} locale={locale} />
      <main>{children}</main>
      <Footer dict={dict} locale={locale} />
    </>
  )
}
