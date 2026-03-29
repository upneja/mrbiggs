'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

type MenuCategory = 'all' | 'starters' | 'burgers' | 'wings' | 'mains' | 'fries' | 'pizza' | 'wraps'

interface MenuItem {
  name: string
  price: string
  category: MenuCategory[]
  description?: string
  highlight?: boolean
}

const menuItems: MenuItem[] = [
  // Starters
  { name: 'Chicken Fingers', price: '$10.00', category: ['starters'] },
  { name: 'Mozzarella Sticks', price: '$8.00', category: ['starters'] },
  { name: 'Mac & Cheese Balls', price: '$8.00', category: ['starters'] },
  { name: 'Fried Calamari', price: '$15.00', category: ['starters'] },
  { name: 'Jalapeno Poppers', price: '$9.00', category: ['starters'] },
  { name: 'Chili Cheese Nachos', price: '$14.00', category: ['starters'], highlight: true, description: 'Perfect for a post-drinks dinner' },
  { name: 'Buff Chix Nachos', price: '$14.00', category: ['starters'] },
  { name: 'Chicken Quesadilla', price: '$15.00', category: ['starters'] },
  { name: 'Cheese Quesadilla', price: '$12.00', category: ['starters'] },
  { name: '2 Hot Dogs', price: '$5.00', category: ['starters'] },
  { name: 'Fried Pickles', price: '$7.00', category: ['starters'] },
  { name: 'Mac & Cheese Bowl', price: '$10.00', category: ['starters'] },
  { name: 'Mac w/ Buff & Blue', price: '$12.00', category: ['starters'] },
  { name: 'Mac w/ Taco', price: '$12.00', category: ['starters'] },
  { name: 'BLT', price: '$12.00', category: ['starters'] },
  { name: 'Caesar Salad', price: '$13.00+', category: ['starters'] },
  { name: 'Arugula Salad', price: '$13.00+', category: ['starters'] },
  { name: 'Tacos', price: '$3.00', category: ['starters'] },
  { name: 'Soup of the Day', price: '$8.00', category: ['starters'] },
  { name: 'Chips & Guacamole', price: '$8.00', category: ['starters'] },
  
  // Burgers
  { name: 'Angus Beef Sliders', price: '$14.00+', category: ['burgers'] },
  { name: '8oz Angus Burger', price: '$14.00+', category: ['burgers'] },
  { name: 'BBQ Bacon Burger', price: '$14.00+', category: ['burgers'] },
  { name: 'Juicy Lucy Burger', price: '$14.00+', category: ['burgers'], highlight: true, description: 'Our signature burger with cheese stuffed inside' },
  { name: 'Turkey Burger', price: '$14.00+', category: ['burgers'] },
  
  // Wings
  { name: 'Buffalo Wings', price: '$12.00+', category: ['wings'], highlight: true, description: 'Great chicken wings!' },
  { name: 'BBQ Wings', price: '$12.00+', category: ['wings'] },
  { name: 'Plain Wings', price: '$12.00+', category: ['wings'] },
  { name: '20 Buffalo Wings', price: '$22.00', category: ['wings'] },
  { name: '20 BBQ Wings', price: '$22.00', category: ['wings'] },
  { name: '20 Plain Wings', price: '$22.00', category: ['wings'] },
  
  // Wraps
  { name: 'Chicken Caesar Wrap', price: '$12.00', category: ['wraps'] },
  { name: 'Buff Chicken Wrap', price: '$12.00', category: ['wraps'] },
  { name: 'Turkey & Cheddar Wrap', price: '$12.00', category: ['wraps'] },
  
  // Fries
  { name: 'Loaded Curly Fries', price: '$13.00', category: ['fries'] },
  { name: 'French Fries', price: '$8.00', category: ['fries'] },
  { name: 'Sweet Potato Fries', price: '$8.00', category: ['fries'] },
  { name: 'Disco Fries', price: '$10.00', category: ['fries'] },
  
  // Pizza
  { name: '4 Cheese Pizza', price: '$10.00', category: ['pizza'] },
  { name: 'Pepperoni Pizza', price: '$11.00', category: ['pizza'] },
  { name: 'Bacon Pizza', price: '$12.00', category: ['pizza'] },
  { name: 'Chicken Pizza', price: '$12.00', category: ['pizza'] },
  
  // Main Plates
  { name: 'Goat Cheese Ravioli', price: '$16.00', category: ['mains'] },
  { name: 'Grilled Chicken Sandwich', price: '$14.00', category: ['mains'] },
  { name: 'Fish & Chips', price: '$15.00', category: ['mains'], highlight: true, description: 'Real cod with traditional beer batter' },
  { name: 'Penne Alla Vodka w/ Chix', price: '$14.00', category: ['mains'] },
  { name: 'Chicken Milanese', price: '$12.00', category: ['mains'] },
  { name: 'Chicken Parm w/ Linguini', price: '$14.00', category: ['mains'] },
  { name: 'Meatballs w/ Linguini', price: '$14.00', category: ['mains'] },
  { name: 'Chicken and Rice', price: '$13.00', category: ['mains'] },
]

const categories: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'starters', label: 'Starters' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'wings', label: 'Wings' },
  { id: 'mains', label: 'Main Plates' },
  { id: 'fries', label: 'Fries' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'wraps', label: 'Wraps' },
]

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all')

  const filteredItems =
    activeCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.category.includes(activeCategory))

  const grubhubUrl = 'https://www.grubhub.com/restaurant/mr-biggs-bar--grill-596-10th-ave-new-york/304544'

  return (
    <div className="pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-7xl font-heading text-center mb-4"
        >
          <span className="text-neon-pink">MENU</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-gray-400 mb-8"
        >
          Order online for delivery or takeout
        </motion.p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-lg font-bold transition-all ${
                activeCategory === category.id
                  ? 'bg-neon-pink text-black border-2 border-neon-pink border-neon-glow'
                  : 'bg-dark-surface text-white border-2 border-gray-700 hover:border-neon-pink/50'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className={`bg-dark-surface border-2 rounded-lg p-6 ${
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
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-heading text-white">{item.name}</h3>
                <span className="text-neon-cyan font-bold">{item.price}</span>
              </div>
              {item.description && (
                <p className="text-gray-400 text-sm mb-4">{item.description}</p>
              )}
              <a
                href={grubhubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-neon-pink hover:text-neon-cyan transition-colors text-sm font-bold"
              >
                Order Now <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Order CTA */}
        <div className="text-center bg-black border-2 border-neon-cyan rounded-lg p-8">
          <h2 className="text-3xl font-heading text-white mb-4">
            Ready to Order?
          </h2>
          <p className="text-gray-400 mb-6">
            Order your favorites for delivery or takeout
          </p>
          <a
            href={grubhubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-pink text-black font-bold rounded-lg hover:bg-neon-purple transition-colors"
          >
            Order on Grubhub <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  )
}

