'use client'

import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 via-neon-purple/20 to-neon-cyan/20 animate-pulse" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Brand Name - Most Prominent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading mb-2">
            <span className="text-neon-pink text-neon-glow">MR. BIGGS</span>
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl font-heading text-neon-cyan text-neon-glow">
            BAR & GRILL
          </p>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading text-white mb-4"
        >
          <span className="text-neon-pink text-neon-glow">WHERE</span>
          <br />
          <span className="text-neon-purple text-neon-glow">HELL'S KITCHEN</span>
          <br />
          <span className="text-neon-cyan text-neon-glow">PARTIES</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 mb-8"
        >
          LGBTQ+ Friendly • Drag Race Viewing Parties • Late Night Food Until 1:45 AM
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/events"
            className="px-8 py-4 bg-neon-pink text-black font-bold text-lg rounded-lg hover:bg-neon-purple transition-all hover:scale-105"
          >
            See What's Happening Tonight
          </Link>
          <a
            href="https://www.grubhub.com/restaurant/mr-biggs-bar--grill-596-10th-ave-new-york/304544"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border-2 border-neon-cyan text-neon-cyan font-bold text-lg rounded-lg hover:bg-neon-cyan hover:text-black transition-all"
          >
            Order Now
          </a>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12"
        >
          <ArrowDown className="w-8 h-8 mx-auto text-neon-pink animate-bounce" />
        </motion.div>
      </div>
    </section>
  )
}

