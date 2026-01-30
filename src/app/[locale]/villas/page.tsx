'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import VillasHero from '@/components/villas/VillasHero'
import VillaCategory from '@/components/villas/VillaCategory'
import FloorplanModal from '@/components/villas/FloorplanModal'
import ButlerService from '@/components/villas/ButlerService'
import IslandBooking from '@/components/villas/IslandBooking'
import { getDictionary, Locale } from '@/lib/dictionaries'

const residencesVillas = [
  {
    id: 1,
    name: 'Beach Pool Residence',
    tagline: 'Where sand meets serenity',
    description: 'Our largest accommodation offers the ultimate in beachfront living. Spread across 581 square meters, this residence features multiple living spaces, a private pool, and direct beach access.',
    images: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2525',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2680',
    ],
    size: '581m²',
    guests: '6',
    bedrooms: 2,
    bathrooms: 3,
    poolSize: '15m x 5m',
    features: ['Private beach', 'Infinity pool', 'Wine cellar', 'Private chef kitchen', 'Butler service'],
  },
  {
    id: 2,
    name: 'Grand Water Villa',
    tagline: 'Floating above paradise',
    description: 'Perched over the crystal-clear lagoon, this expansive villa offers uninterrupted views and the ultimate in overwater luxury living.',
    images: [
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=2673',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2670',
    ],
    size: '425m²',
    guests: '4',
    bedrooms: 2,
    bathrooms: 2,
    poolSize: '12m x 4m',
    features: ['Overwater deck', 'Glass floor panels', 'Sunset terrace', 'Private spa room'],
  },
]

const familyVillas = [
  {
    id: 3,
    name: 'Family Beach Villa',
    tagline: 'Space for everyone',
    description: 'Designed with families in mind, this beachfront villa offers interconnected spaces that allow both togetherness and privacy.',
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2670',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2649',
    ],
    size: '380m²',
    guests: '6',
    bedrooms: 2,
    bathrooms: 2,
    poolSize: '10m x 4m',
    features: ['Kids pool area', 'Game room', 'Outdoor playground', 'Nanny service available'],
  },
]

const romanticVillas = [
  {
    id: 4,
    name: 'Romantic Retreat',
    tagline: 'Accessible only by boat',
    description: 'The ultimate expression of privacy, this secluded overwater villa is a world unto itself, perfect for honeymooners and couples seeking intimacy.',
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2670',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2649',
    ],
    size: '298m²',
    guests: '2',
    bedrooms: 1,
    bathrooms: 1,
    poolSize: '8m x 4m',
    features: ['Private boat transfer', 'Couples spa', 'Champagne bar', 'Stargazing deck'],
  },
]

const standardVillas = [
  {
    id: 5,
    name: 'Ocean Pool Villa',
    tagline: 'Suspended above the lagoon',
    description: 'Wake to panoramic ocean views from your private overwater sanctuary, complete with infinity pool and direct lagoon access.',
    images: [
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=2673',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2525',
    ],
    size: '245m²',
    guests: '3',
    bedrooms: 1,
    bathrooms: 1,
    poolSize: '6m x 3m',
    features: ['Ocean views', 'Private pool', 'Sunset terrace', 'Outdoor shower'],
  },
]

const allVillas = [...residencesVillas, ...familyVillas, ...romanticVillas, ...standardVillas]

export default function VillasPage() {
  const params = useParams()
  const locale = (params.locale as Locale) || 'en'
  const dict = getDictionary(locale)
  const [modalVillaId, setModalVillaId] = useState<number | null>(null)

  const handleViewFloorplan = (villaId: number) => {
    setModalVillaId(villaId)
  }

  const handleCloseModal = () => {
    setModalVillaId(null)
  }

  const selectedVilla = modalVillaId ? allVillas.find(v => v.id === modalVillaId) : null

  return (
    <>
      <VillasHero dict={dict} locale={locale} />

      <VillaCategory
        id="residences"
        title={dict.villasPage.residences.title}
        titleHighlight={dict.villasPage.residences.titleHighlight}
        subtitle={dict.villasPage.residences.subtitle}
        description={dict.villasPage.residences.description}
        villas={residencesVillas}
        onViewFloorplan={handleViewFloorplan}
        theme="light"
        dict={dict}
        locale={locale}
      />

      <VillaCategory
        id="family"
        title={dict.villasPage.family.title}
        titleHighlight={dict.villasPage.family.titleHighlight}
        subtitle={dict.villasPage.family.subtitle}
        description={dict.villasPage.family.description}
        villas={familyVillas}
        onViewFloorplan={handleViewFloorplan}
        theme="dark"
        dict={dict}
        locale={locale}
      />

      <VillaCategory
        id="romantic"
        title={dict.villasPage.romantic.title}
        titleHighlight={dict.villasPage.romantic.titleHighlight}
        subtitle={dict.villasPage.romantic.subtitle}
        description={dict.villasPage.romantic.description}
        villas={romanticVillas}
        onViewFloorplan={handleViewFloorplan}
        theme="light"
        dict={dict}
        locale={locale}
      />

      <VillaCategory
        id="standard"
        title={dict.villasPage.standard.title}
        titleHighlight={dict.villasPage.standard.titleHighlight}
        subtitle={dict.villasPage.standard.subtitle}
        description={dict.villasPage.standard.description}
        villas={standardVillas}
        onViewFloorplan={handleViewFloorplan}
        theme="dark"
        dict={dict}
        locale={locale}
      />

      <ButlerService dict={dict} locale={locale} />
      <IslandBooking dict={dict} locale={locale} />

      {selectedVilla && (
        <FloorplanModal
          isOpen={true}
          onClose={handleCloseModal}
          villa={selectedVilla}
        />
      )}
    </>
  )
}
