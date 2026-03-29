'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Phone, Clock, Zap } from 'lucide-react'

const orderingOptions = [
  {
    name: 'Grubhub',
    description: 'Order for delivery or pickup',
    url: 'https://www.grubhub.com/restaurant/mr-biggs-bar--grill-596-10th-ave-new-york/304544',
    icon: ExternalLink,
    color: 'neon-pink',
  },
  {
    name: 'Seamless',
    description: 'Fast delivery to your door',
    url: 'https://www.seamless.com/menu/mr-biggs-bar--grill-596-10th-ave-new-york/304544',
    icon: ExternalLink,
    color: 'neon-cyan',
  },
  {
    name: 'Phone Order',
    description: 'Call us directly',
    url: 'tel:+12122462030',
    icon: Phone,
    color: 'neon-purple',
  },
]

const quickItems = [
  { name: 'Juicy Lucy Burger', price: '$14.00+' },
  { name: 'Fish & Chips', price: '$15.00' },
  { name: 'Buffalo Wings', price: '$12.00+' },
  { name: 'Chili Cheese Nachos', price: '$14.00' },
]

export default function OrderPage() {
  return (
    <div className="pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-7xl font-heading text-center mb-4"
        >
          <span className="text-neon-pink">ORDER</span>{' '}
          <span className="text-neon-cyan">NOW</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-gray-400 mb-12"
        >
          Fast delivery, fresh food, open until 1:45 AM
        </motion.p>

        {/* Ordering Options */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {orderingOptions.map((option, index) => {
            const Icon = option.icon
            const colorClasses = {
              'neon-pink': {
                border: 'border-neon-pink',
                bg: 'bg-neon-pink/20',
                text: 'text-neon-pink',
                icon: 'text-neon-pink',
              },
              'neon-cyan': {
                border: 'border-neon-cyan',
                bg: 'bg-neon-cyan/20',
                text: 'text-neon-cyan',
                icon: 'text-neon-cyan',
              },
              'neon-purple': {
                border: 'border-neon-purple',
                bg: 'bg-neon-purple/20',
                text: 'text-neon-purple',
                icon: 'text-neon-purple',
              },
            }
            const colors = colorClasses[option.color as keyof typeof colorClasses]
            return (
              <motion.a
                key={index}
                href={option.url}
                target={option.name === 'Phone Order' ? undefined : '_blank'}
                rel={option.name === 'Phone Order' ? undefined : 'noopener noreferrer'}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`bg-dark-surface border-2 ${colors.border} rounded-lg p-8 text-center hover:bg-black transition-all`}
              >
                <div className={`inline-flex p-4 rounded-full ${colors.bg} mb-4`}>
                  <Icon className={`w-8 h-8 ${colors.icon}`} />
                </div>
                <h3 className="text-2xl font-heading text-white mb-2">{option.name}</h3>
                <p className="text-gray-400 mb-4">{option.description}</p>
                <span className={`${colors.text} font-bold`}>
                  {option.name === 'Phone Order' ? 'Call Now' : 'Order Now'} →
                </span>
              </motion.a>
            )
          })}
        </div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-black border-2 border-neon-cyan rounded-lg p-8 mb-12"
        >
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <Zap className="w-8 h-8 text-neon-pink mx-auto mb-2" />
              <p className="text-2xl font-heading text-white mb-1">Fast Delivery</p>
              <p className="text-gray-400 text-sm">Ahead of schedule, every time</p>
            </div>
            <div>
              <Clock className="w-8 h-8 text-neon-cyan mx-auto mb-2" />
              <p className="text-2xl font-heading text-white mb-1">Until 1:45 AM</p>
              <p className="text-gray-400 text-sm">Late night food delivery</p>
            </div>
            <div>
              <Phone className="w-8 h-8 text-neon-purple mx-auto mb-2" />
              <p className="text-2xl font-heading text-white mb-1">Hot & Fresh</p>
              <p className="text-gray-400 text-sm">Food delivered fresh</p>
            </div>
          </div>
        </motion.div>

        {/* Quick Menu Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="text-4xl font-heading text-center mb-8">
            <span className="text-neon-purple">POPULAR</span>{' '}
            <span className="text-neon-pink">ITEMS</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {quickItems.map((item, index) => (
              <div
                key={index}
                className="bg-dark-surface border-2 border-gray-700 rounded-lg p-4 flex justify-between items-center"
              >
                <div>
                  <h3 className="text-lg font-heading text-white">{item.name}</h3>
                  <p className="text-neon-cyan font-bold">{item.price}</p>
                </div>
                <a
                  href="https://www.grubhub.com/restaurant/mr-biggs-bar--grill-596-10th-ave-new-york/304544"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-neon-pink text-black font-bold rounded hover:bg-neon-purple transition-colors"
                >
                  Add to Order
                </a>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center bg-black border-2 border-neon-pink border-neon-glow rounded-lg p-8"
        >
          <h2 className="text-3xl font-heading text-white mb-4">
            Hungry at 2 AM?
          </h2>
          <p className="text-gray-400 mb-6">
            We've got you covered. Order now for delivery or takeout.
          </p>
          <a
            href="https://www.grubhub.com/restaurant/mr-biggs-bar--grill-596-10th-ave-new-york/304544"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-pink text-black font-bold rounded-lg hover:bg-neon-purple transition-colors"
          >
            Order on Grubhub <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </div>
  )
}

