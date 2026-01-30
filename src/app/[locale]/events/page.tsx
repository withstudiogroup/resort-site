'use client'

import EventsHero from '@/components/events/EventsHero'
import EventTypes from '@/components/events/EventTypes'
import EventsVenue from '@/components/events/EventsVenue'
import EventsCTA from '@/components/events/EventsCTA'

export default function EventsPage() {
  return (
    <>
      <EventsHero />
      <EventTypes />
      <EventsVenue />
      <EventsCTA />
    </>
  )
}
