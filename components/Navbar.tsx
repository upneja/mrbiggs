'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/menu', label: 'Menu' },
    { href: '/events', label: 'Events' },
    { href: '/about', label: 'About' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-neon-pink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-heading text-neon-pink text-neon-glow leading-tight">
                MR. BIGGS
              </span>
              <span className="text-xs md:text-sm font-heading text-neon-cyan uppercase tracking-wider">
                Bar & Grill
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white hover:text-neon-pink transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.grubhub.com/restaurant/mr-biggs-bar--grill-596-10th-ave-new-york/304544"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-neon-pink text-black font-bold rounded hover:bg-neon-purple transition-colors"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-t border-neon-pink/20"
          >
            <div className="px-4 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-white hover:text-neon-pink transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://www.grubhub.com/restaurant/mr-biggs-bar--grill-596-10th-ave-new-york/304544"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2 bg-neon-pink text-black font-bold rounded text-center"
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

