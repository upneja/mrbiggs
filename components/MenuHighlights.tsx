'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

const menuItems = [
  {
    name: 'Juicy Lucy Burger',
    price: '$14.00+',
    description: 'Our signature burger with cheese stuffed inside',
    highlight: true,
  },
  {
    name: 'Fish & Chips',
    price: '$15.00',
    description: 'Real cod with traditional beer batter',
    highlight: true,
  },
  {
    name: 'Buffalo Wings',
    price: '$12.00+',
    description: 'Great chicken wings!',
    highlight: false,
  },
  {
    name: 'Chili Cheese Nachos',
    price: '$14.00',
    description: 'Perfect for a post-drinks dinner',
    highlight: false,
  },
]

export default function MenuHighlights() {
  return (
    <section className="py-20 px-4 bg-dark-surface">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-heading text-center mb-4"
        >
          <span className="text-neon-cyan">MENU</span>{' '}
          <span className="text-neon-pink">HIGHLIGHTS</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 mb-12"
        >
          Customer favorites that keep them coming back
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`bg-black border-2 rounded-lg p-6 ${
                item.highlight
                  ? 'border-neon-pink border-neon-glow'
                  : 'border-gray-700'
              }`}
            >
              {item.highlight && (
                <span className="inline-block px-2 py-1 bg-neon-pink text-black text-xs font-bold rounded mb-2">
                  FAVORITE
                </span>
              )}
              <h3 className="text-xl font-heading text-white mb-2">{item.name}</h3>
              <p className="text-neon-cyan font-bold mb-2">{item.price}</p>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link
            href="/menu"
            className="inline-block px-8 py-4 bg-neon-cyan text-black font-bold rounded-lg hover:bg-neon-pink transition-colors mr-4"
          >
            View Full Menu
          </Link>
          <a
            href="https://www.grubhub.com/restaurant/mr-biggs-bar--grill-596-10th-ave-new-york/304544"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-neon-pink text-neon-pink font-bold rounded-lg hover:bg-neon-pink hover:text-black transition-colors"
          >
            Order Now <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

