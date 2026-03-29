import Hero from '@/components/Hero'
import TodaysSpecials from '@/components/TodaysSpecials'
import UpcomingEvents from '@/components/UpcomingEvents'
import MenuHighlights from '@/components/MenuHighlights'
import WhyMrBiggs from '@/components/WhyMrBiggs'
import SocialProof from '@/components/SocialProof'

export default function Home() {
  return (
    <div className="pt-20 md:pt-24">
      <Hero />
      <TodaysSpecials />
      <UpcomingEvents />
      <MenuHighlights />
      <WhyMrBiggs />
      <SocialProof />
    </div>
  )
}

