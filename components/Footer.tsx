import Link from 'next/link'
import { MapPin, Phone, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark-surface border-t border-neon-pink/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Brand Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading mb-2">
            <span className="text-neon-pink text-neon-glow">MR. BIGGS</span>
          </h2>
          <p className="text-xl md:text-2xl font-heading text-neon-cyan">
            BAR & GRILL
          </p>
          <p className="text-gray-400 mt-2">596 10th Ave, Hell's Kitchen, NYC</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Location & Hours */}
          <div>
            <h3 className="text-xl font-heading text-neon-pink mb-4">Location & Hours</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-neon-cyan mt-0.5 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps/place/596+10th+Ave,+New+York,+NY+10036"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neon-cyan transition-colors"
                >
                  596 10th Ave, New York, NY 10036
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-neon-cyan mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+12122462030"
                  className="hover:text-neon-cyan transition-colors"
                >
                  (212) 246-2030
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-neon-cyan mt-0.5 flex-shrink-0" />
                <div>
                  <p>Delivery: 12:00 AM - 1:45 AM</p>
                  <p>Takeout: 12:00 AM - 1:45 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-heading text-neon-pink mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/menu" className="hover:text-neon-cyan transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-neon-cyan transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-neon-cyan transition-colors">
                  About
                </Link>
              </li>
              <li>
                <a
                  href="https://www.grubhub.com/restaurant/mr-biggs-bar--grill-596-10th-ave-new-york/304544"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neon-cyan transition-colors"
                >
                  Order Online
                </a>
              </li>
            </ul>
          </div>

          {/* Order Now CTA */}
          <div>
            <h3 className="text-xl font-heading text-neon-pink mb-4">Order Now</h3>
            <p className="text-sm mb-4">
              Whether you're craving a quick bite or looking to treat yourself to a delicious meal, order your Mr. Biggs favorites for takeout or delivery.
            </p>
            <a
              href="https://www.grubhub.com/restaurant/mr-biggs-bar--grill-596-10th-ave-new-york/304544"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-neon-pink text-black font-bold rounded hover:bg-neon-purple transition-colors"
            >
              Order on Grubhub
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-neon-pink/20 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Mr. Biggs Bar & Grill. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

