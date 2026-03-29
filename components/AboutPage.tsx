'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Heart } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-7xl font-heading text-center mb-4"
        >
          <span className="text-neon-pink">ABOUT</span>{' '}
          <span className="text-neon-cyan">MR. BIGGS</span>
        </motion.h1>

        {/* Our Story */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-heading text-neon-purple mb-4">Our Story</h2>
          <div className="bg-dark-surface border-2 border-gray-700 rounded-lg p-8">
            <p className="text-gray-300 mb-4 text-lg">
              Mr. Biggs Bar & Grill has been a staple of Hell's Kitchen since [Year], serving up classic American comfort food with a side of community spirit. We're more than just a bar and grill—we're a gathering place for friends, neighbors, and visitors looking for great food, great drinks, and great times.
            </p>
            <p className="text-gray-300 mb-4 text-lg">
              After our spectacular renovation, we've elevated our food quality while maintaining the welcoming, high-energy atmosphere that makes us special. Whether you're catching a Drag Race viewing party on Friday night, belting out karaoke tunes, or just grabbing a late-night bite after work, Mr. Biggs is where Hell's Kitchen parties.
            </p>
            <p className="text-gray-300 text-lg">
              We're proud to be an LGBTQ+ friendly establishment, welcoming everyone with open arms and celebrating the diversity that makes our neighborhood—and our city—so special.
            </p>
          </div>
        </motion.section>

        {/* Our Values */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-heading text-neon-pink mb-4">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-black border-2 border-neon-purple rounded-lg p-6 text-center">
              <Heart className="w-12 h-12 text-neon-pink mx-auto mb-4" />
              <h3 className="text-xl font-heading text-white mb-2">Inclusivity</h3>
              <p className="text-gray-400 text-sm">
                Everyone is welcome. We celebrate diversity and create a safe space for all.
              </p>
            </div>
            <div className="bg-black border-2 border-neon-cyan rounded-lg p-6 text-center">
              <Heart className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
              <h3 className="text-xl font-heading text-white mb-2">Community</h3>
              <p className="text-gray-400 text-sm">
                We're not just a restaurant—we're part of the Hell's Kitchen family.
              </p>
            </div>
            <div className="bg-black border-2 border-neon-pink rounded-lg p-6 text-center">
              <Heart className="w-12 h-12 text-neon-pink mx-auto mb-4" />
              <h3 className="text-xl font-heading text-white mb-2">Quality</h3>
              <p className="text-gray-400 text-sm">
                Fresh food, fast delivery, and great service—every single time.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Location & Hours */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-heading text-neon-cyan mb-4">Location & Hours</h2>
          <div className="bg-dark-surface border-2 border-gray-700 rounded-lg p-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-neon-pink mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-heading text-white mb-1">Address</h3>
                  <a
                    href="https://www.google.com/maps/place/596+10th+Ave,+New+York,+NY+10036"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neon-cyan hover:text-neon-pink transition-colors"
                  >
                    596 10th Ave, New York, NY 10036
                  </a>
                  <p className="text-gray-400 text-sm mt-1">
                    Located in the heart of Hell's Kitchen, just blocks from Times Square
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-neon-pink mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-heading text-white mb-1">Phone</h3>
                  <a
                    href="tel:+12122462030"
                    className="text-neon-cyan hover:text-neon-pink transition-colors"
                  >
                    (212) 246-2030
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-neon-pink mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-heading text-white mb-1">Hours</h3>
                  <div className="text-gray-300 space-y-1">
                    <p><strong>Delivery:</strong> 12:00 AM - 1:45 AM</p>
                    <p><strong>Takeout:</strong> 12:00 AM - 1:45 AM</p>
                    <p className="text-neon-cyan text-sm mt-2">
                      Where else can you get food delivered at 2:30 AM?
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="mt-8 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1234567890123!2d-73.991234!3d40.758234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzI5LjYiTiA3M8KwNTknMjguNCJX!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
              />
            </div>
          </div>
        </motion.section>

        {/* Recently Renovated */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-black border-2 border-neon-pink border-neon-glow rounded-lg p-8 text-center"
        >
          <h2 className="text-3xl font-heading text-white mb-4">
            Recently Renovated
          </h2>
          <p className="text-gray-300 text-lg mb-4">
            After our spectacular renovation, we've improved our food quality and dining experience while keeping the same welcoming, high-energy vibe that makes us special.
          </p>
          <p className="text-neon-cyan font-bold">
            Better food, better experience, same great community.
          </p>
        </motion.section>
      </div>
    </div>
  )
}

