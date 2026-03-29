'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    quote: "Where else can you get traditionally awesome pub food delivered at 230 in the morning?",
    author: 'Matthew',
    rating: 5,
    source: 'Seamless',
  },
  {
    quote: "Food was hot, fresh, timely, everything I expected and more 5 out of 5, nailed it.",
    author: 'David',
    rating: 5,
    source: 'Grubhub',
  },
  {
    quote: "I've ordered from mr. Biggs a few times while staying at hotels in Midtown and the delivery was not only ahead of schedule but it came fresh, the food was delicious.",
    author: 'R',
    rating: 5,
    source: 'Grubhub',
  },
]

export default function SocialProof() {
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
          <span className="text-neon-purple">WHAT</span>{' '}
          <span className="text-neon-pink">PEOPLE SAY</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-black border-2 border-neon-purple/50 rounded-lg p-6"
            >
              <Quote className="w-8 h-8 text-neon-pink mb-4" />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-gray-300 mb-4 italic">"{review.quote}"</p>
              <div className="flex justify-between items-center">
                <span className="text-neon-cyan font-bold">— {review.author}</span>
                <span className="text-gray-500 text-sm">{review.source}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

