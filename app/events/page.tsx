import EventsPage from '@/components/EventsPage'

export const metadata = {
  title: 'Events | Mr. Biggs Bar & Grill',
  description: 'Join us for Drag Race viewing parties every Friday, karaoke nights, and more. Check out our event calendar.',
}

export default function Events() {
  return (
    <div className="pt-20 md:pt-24">
      <EventsPage />
    </div>
  )
}

