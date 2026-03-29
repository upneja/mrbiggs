'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock } from 'lucide-react'
import Link from 'next/link'
import { format, addDays, isFriday } from 'date-fns'

export default function UpcomingEvents() {
  const getNextFriday = () => {
    const today = new Date()
    let daysUntilFriday = (5 - today.getDay() + 7) % 7
    if (daysUntilFriday === 0 && today.getDay() !== 5) {
      daysUntilFriday = 7
    }
    return addDays(today, daysUntilFriday)
  }

  const nextDragRace = getNextFriday()

  const events = [
    {
      title: 'Drag Race Viewing Party',
      date: nextDragRace,
      time: '8:00 PM',
      description: 'Every Friday night. Join us for the ultimate viewing experience!',
      highlight: true,
    },
    {
      title: 'Karaoke Night',
      date: addDays(new Date(), 2),
      time: '9:00 PM',
      description: 'Sing your heart out with friends',
      highlight: false,
    },
  ]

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
          <span className="text-neon-purple">UPCOMING</span>{' '}
          <span className="text-neon-pink">EVENTS</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-dark-surface border-2 rounded-lg p-6 ${
                event.highlight
                  ? 'border-neon-pink border-neon-glow'
                  : 'border-gray-700'
              }`}
            >
              {event.highlight && (
                <span className="inline-block px-3 py-1 bg-neon-pink text-black text-xs font-bold rounded mb-3">
                  FEATURED
                </span>
              )}
              <h3 className="text-2xl font-heading text-white mb-3">{event.title}</h3>
              <div className="flex items-center gap-4 text-gray-400 mb-2">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{format(event.date, 'MMM d, yyyy')}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{event.time}</span>
                </div>
              </div>
              <p className="text-gray-300">{event.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Link
            href="/events"
            className="inline-block px-8 py-4 bg-neon-purple text-white font-bold rounded-lg hover:bg-neon-pink transition-colors"
          >
            View Full Calendar
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

