import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import Reveal from './ui/Reveal'

const QUOTES = [
  {
    text: 'The tasting menu reads like a short story with a real arc \u2014 quiet start, confident middle, an ending that lands. Best table I\u2019ve had this year.',
    name: 'Aditi Rao',
    role: 'Food columnist, The Weekend Table',
  },
  {
    text: 'Rare to find a rooftop this considered. The service knows exactly when to explain a dish and when to just let you eat it.',
    name: 'Rohan Mehta',
    role: 'Regular guest, since 2023',
  },
  {
    text: 'Brought clients for a quiet dinner and stayed two hours longer than planned. That\u2019s the whole review.',
    name: 'Sana Iyer',
    role: 'Private events client',
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % QUOTES.length), 6000)
    return () => clearInterval(t)
  }, [])

  const next = () => setIndex((i) => (i + 1) % QUOTES.length)
  const prev = () => setIndex((i) => (i - 1 + QUOTES.length) % QUOTES.length)

  return (
    <section className="bg-ivory">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32 text-center">
        <Reveal>
          <Quote className="mx-auto text-brass mb-8" size={32} strokeWidth={1.5} />
        </Reveal>

        <div className="relative min-h-[180px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-display italic text-2xl md:text-3xl leading-snug text-ink/90">
                &ldquo;{QUOTES[index].text}&rdquo;
              </p>
              <p className="mt-6 font-mono text-xs tracking-widest uppercase text-brass">
                {QUOTES[index].name} &middot; {QUOTES[index].role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="p-2 text-stone hover:text-brass transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {QUOTES.map((_, i) => (
              <button
                key={i}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-brass' : 'w-1.5 bg-stone/30'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="p-2 text-stone hover:text-brass transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
