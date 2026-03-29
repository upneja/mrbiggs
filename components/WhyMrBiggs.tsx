'use client'

import { motion } from 'framer-motion'
import { Clock, Users, Star, Zap } from 'lucide-react'

const stats = [
  {
    icon: Clock,
    title: 'Late Night Food Until 1:45 AM',
    description: 'Where else can you get food delivered at 2:30 AM?',
    color: 'neon-pink',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Ahead of schedule, every time',
    color: 'neon-cyan',
  },
  {
    icon: Users,
    title: 'LGBTQ+ Friendly',
    description: 'Welcoming everyone since day one',
    color: 'neon-purple',
  },
  {
    icon: Star,
    title: 'Recently Renovated',
    description: 'Better food, better experience',
    color: 'gold',
  },
]

export default function WhyMrBiggs() {
  return (
    <section className="py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-heading text-center mb-12"
        >
          <span className="text-neon-pink">WHY</span>{' '}
          <span className="text-neon-cyan">MR. BIGGS?</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            const colorClasses = {
              'neon-pink': 'bg-neon-pink/20 text-neon-pink',
              'neon-cyan': 'bg-neon-cyan/20 text-neon-cyan',
              'neon-purple': 'bg-neon-purple/20 text-neon-purple',
              'gold': 'bg-gold/20 text-gold',
            }
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-dark-surface border-2 border-gray-700 rounded-lg p-6 text-center"
              >
                <div className={`inline-flex p-4 rounded-full ${colorClasses[stat.color as keyof typeof colorClasses]} mb-4`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-heading text-white mb-2">{stat.title}</h3>
                <p className="text-gray-400 text-sm">{stat.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

