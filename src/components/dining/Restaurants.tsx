'use client'

import { motion } from 'framer-motion'
import RestaurantCard from './RestaurantCard'
import { Dictionary, Locale } from '@/lib/dictionaries'

const restaurants = [
  {
    name: 'Aragu',
    subtitle: 'Fine Dining Restaurant',
    highlight: 'The ambiance celebrates the ocean,',
    description:
      'a piano fills the conversation, cuisine that unites the East and the West with wines imported from the very best: the unforgettable experience of Aragu.',
    images: [
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2670',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2574',
      'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2670',
    ],
    cuisine: 'Contemporary Asian',
    capacity: '48 guests',
    hours: '6:30 PM - 10:30 PM',
    dressCode: 'Smart Elegant',
  },
  {
    name: 'Tavaru',
    subtitle: 'Teppanyaki & Wine Cellar',
    highlight: 'Japanese Teppanyaki elevated to new heights',
    description:
      "while below the island's secret cellar houses the most exclusive collection of wine in the Indian Ocean. An intimate experience for the senses.",
    images: [
      'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?q=80&w=2670',
      'https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=2532',
      'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=2625',
    ],
    cuisine: 'Japanese Teppanyaki',
    capacity: '16 guests',
    hours: '7:00 PM - 10:00 PM',
    dressCode: 'Smart Casual',
  },
  {
    name: 'Cove',
    subtitle: 'Wellness Restaurant',
    highlight: 'Where fine dining meets wellness,',
    description:
      'offering a thoughtfully crafted menu of well-balanced, nutritious meals inspired by the bounty of nature and the wisdom of traditional healing.',
    images: [
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=2574',
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2670',
      'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2670',
    ],
    cuisine: 'Health & Wellness',
    capacity: '32 guests',
    hours: '7:00 AM - 9:00 PM',
    dressCode: 'Casual',
  },
  {
    name: 'Athiri',
    subtitle: 'Main Restaurant',
    highlight: 'A team of chefs from 14 nations',
    description:
      'use the finest imported and local ingredients to serve a global menu of authentic, homestyle food. The heart of our culinary experience.',
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2670',
      'https://images.unsplash.com/photo-1592861956120-e524fc739696?q=80&w=2670',
      'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=2574',
    ],
    cuisine: 'International',
    capacity: '120 guests',
    hours: '6:30 AM - 10:30 PM',
    dressCode: 'Resort Casual',
  },
  {
    name: 'Avi',
    subtitle: 'Pool Bar & Lounge',
    highlight: 'The poolside chillout and evening hangout',
    description:
      'where the mixologist pours inspiring creations. From fresh juices to signature cocktails, light bites to sunset tapas.',
    images: [
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=2669',
      'https://images.unsplash.com/photo-1571950006415-81a3e3b54bd2?q=80&w=2574',
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2670',
    ],
    cuisine: 'Bar & Light Bites',
    capacity: '60 guests',
    hours: '10:00 AM - 11:00 PM',
    dressCode: 'Casual',
  },
]

interface RestaurantsProps {
  dict: Dictionary
  locale: Locale
}

export default function Restaurants({ dict, locale }: RestaurantsProps) {
  const dining = dict.dining

  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className={`text-gold-500 tracking-[0.3em] uppercase ${locale === 'ko' ? 'text-[10px]' : 'text-xs'}`}>
              {dining.restaurants}
            </span>
            <div className="w-12 h-px bg-gold-500" />
          </div>
          <h2 className="font-display text-display-md text-navy-800 mb-6">
            {dining.restaurantsTitle} <span className="italic text-gold-600">{dining.restaurantsTitleHighlight}</span>
          </h2>
          <p className={`text-navy-600 leading-relaxed ${locale === 'ko' ? 'text-base' : 'text-lg'}`}>
            {dining.restaurantsDesc}
          </p>
        </motion.div>

        {/* Restaurant Cards */}
        <div className="space-y-32">
          {restaurants.map((restaurant, index) => (
            <RestaurantCard
              key={restaurant.name}
              restaurant={restaurant}
              reversed={index % 2 === 1}
              dict={dict}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
