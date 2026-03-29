'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin } from 'lucide-react'
import { format, addDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isFriday } from 'date-fns'

export default function EventsPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const getNextFriday = () => {
    const today = new Date()
    let daysUntilFriday = (5 - today.getDay() + 7) % 7
    if (daysUntilFriday === 0 && today.getDay() !== 5) {
      daysUntilFriday = 7
    }
    return addDays(today, daysUntilFriday)
  }

  const recurringEvents = [
    {
      title: 'Drag Race Viewing Party',
      day: 'Friday',
      time: '8:00 PM',
      description: 'Every Friday night. Join us for the ultimate viewing experience! Watch the latest episode with friends, enjoy special drink deals, and celebrate with the community.',
      highlight: true,
    },
    {
      title: 'Happy Hour',
      day: 'Daily',
      time: '4:00 PM - 7:00 PM',
      description: 'Daily happy hour with drink specials and appetizer deals.',
      highlight: false,
    },
    {
      title: 'Karaoke Night',
      day: 'Check Calendar',
      time: '9:00 PM',
      description: 'Sing your heart out with friends. Great selection of songs and a supportive crowd.',
      highlight: false,
    },
  ]

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const nextMonth = () => {
    setCurrentMonth(addDays(monthStart, 32))
  }

  const prevMonth = () => {
    setCurrentMonth(addDays(monthStart, -1))
  }

  const getEventsForDay = (day: Date) => {
    const events = []
    if (isFriday(day)) {
      events.push({
        title: 'Drag Race Viewing Party',
        time: '8:00 PM',
        highlight: true,
      })
    }
    return events
  }

  return (
    <div className="pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-7xl font-heading text-center mb-4"
        >
          <span className="text-neon-pink">EVENTS</span>{' '}
          <span className="text-neon-purple">CALENDAR</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-gray-400 mb-12"
        >
          Join us for weekly events and special occasions
        </motion.p>

        {/* Featured Event */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-black border-2 border-neon-pink border-neon-glow rounded-lg p-8 mb-12"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-neon-pink/20 rounded-full flex items-center justify-center">
                <Calendar className="w-8 h-8 text-neon-pink" />
              </div>
            </div>
            <div className="flex-1">
              <span className="inline-block px-3 py-1 bg-neon-pink text-black text-xs font-bold rounded mb-2">
                FEATURED EVENT
              </span>
              <h2 className="text-3xl font-heading text-white mb-2">
                Drag Race Viewing Party
              </h2>
              <div className="flex items-center gap-4 text-gray-400 mb-3">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Every Friday</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>8:00 PM</span>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                Join us every Friday night for the ultimate Drag Race viewing experience! Watch the latest episode with friends, enjoy special drink deals, and celebrate with the LGBTQ+ community. It's the party you don't want to miss!
              </p>
              <div className="flex items-center gap-2 text-neon-cyan">
                <MapPin className="w-4 h-4" />
                <span>596 10th Ave, Hell's Kitchen</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recurring Events */}
        <div className="mb-12">
          <h2 className="text-4xl font-heading text-center mb-8">
            <span className="text-neon-cyan">RECURRING</span>{' '}
            <span className="text-neon-purple">EVENTS</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {recurringEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className={`bg-dark-surface border-2 rounded-lg p-6 ${
                  event.highlight
                    ? 'border-neon-pink border-neon-glow'
                    : 'border-gray-700'
                }`}
              >
                {event.highlight && (
                  <span className="inline-block px-2 py-1 bg-neon-pink text-black text-xs font-bold rounded mb-2">
                    FEATURED
                  </span>
                )}
                <h3 className="text-xl font-heading text-white mb-2">{event.title}</h3>
                <div className="flex items-center gap-2 text-gray-400 mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{event.day}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 mb-3">
                  <Clock className="w-4 h-4" />
                  <span>{event.time}</span>
                </div>
                <p className="text-gray-300 text-sm">{event.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Calendar */}
        <div className="bg-dark-surface border-2 border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={prevMonth}
              className="px-4 py-2 bg-neon-purple text-white rounded hover:bg-neon-pink transition-colors"
            >
              Previous
            </button>
            <h2 className="text-2xl font-heading text-white">
              {format(currentMonth, 'MMMM yyyy')}
            </h2>
            <button
              onClick={nextMonth}
              className="px-4 py-2 bg-neon-purple text-white rounded hover:bg-neon-pink transition-colors"
            >
              Next
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center text-gray-400 font-bold text-sm py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {daysInMonth.map((day, index) => {
              const events = getEventsForDay(day)
              const isToday = isSameDay(day, new Date())
              const isDragRaceDay = isFriday(day)

              return (
                <div
                  key={index}
                  className={`min-h-[80px] p-2 rounded border-2 ${
                    isToday
                      ? 'border-neon-cyan bg-neon-cyan/10'
                      : isDragRaceDay
                      ? 'border-neon-pink/50 bg-neon-pink/5'
                      : 'border-gray-700'
                  }`}
                >
                  <div className="text-sm font-bold mb-1">{format(day, 'd')}</div>
                  {events.map((event, idx) => (
                    <div
                      key={idx}
                      className="text-xs bg-neon-pink text-black px-1 rounded mb-1 font-bold"
                    >
                      {event.title}
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

