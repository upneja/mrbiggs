'use client'

import { motion } from 'framer-motion'
import { Clock, Sparkles } from 'lucide-react'

export default function TodaysSpecials() {
  const getCurrentHour = () => {
    return new Date().getHours()
  }

  const isHappyHour = () => {
    const hour = getCurrentHour()
    return hour >= 16 && hour < 19 // 4 PM - 7 PM
  }

  return (
    <section className="py-20 px-4 bg-dark-surface">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-heading text-center mb-12"
        >
          <span className="text-neon-pink">TODAY'S</span>{' '}
          <span className="text-neon-cyan">SPECIALS</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* $5 Frozen Margaritas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-black border-2 border-neon-pink rounded-lg p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-pink/20 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-6 h-6 text-neon-pink" />
                <span className="text-neon-pink font-bold text-sm uppercase">All Day Special</span>
              </div>
              <h3 className="text-3xl font-heading text-white mb-2">
                $5 Frozen Margaritas
              </h3>
              <p className="text-gray-400">Every day, all day. No exceptions.</p>
            </div>
          </motion.div>

          {/* Happy Hour */}
          {isHappyHour() ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-black border-2 border-neon-cyan rounded-lg p-6 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/20 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-6 h-6 text-neon-cyan" />
                  <span className="text-neon-cyan font-bold text-sm uppercase">Happening Now</span>
                </div>
                <h3 className="text-3xl font-heading text-white mb-2">
                  Happy Hour
                </h3>
                <p className="text-gray-400">4 PM - 7 PM Daily</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-black border-2 border-gray-700 rounded-lg p-6"
            >
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-6 h-6 text-gray-500" />
                <span className="text-gray-500 font-bold text-sm uppercase">Coming Soon</span>
              </div>
              <h3 className="text-3xl font-heading text-gray-500 mb-2">
                Happy Hour
              </h3>
              <p className="text-gray-600">4 PM - 7 PM Daily</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

