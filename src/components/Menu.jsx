import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './ui/Reveal'

const COURSES = [
  {
    course: 'Amuse-Bouche',
    dish: 'Smoked Beetroot & Whey Tart',
    note: 'goat curd, dill oil, rye crumb',
    price: '—',
  },
  {
    course: 'First',
    dish: 'Charred Corn Velouté',
    note: 'brown butter, chili oil, toasted seeds',
    price: '₹ 420',
  },
  {
    course: 'Second',
    dish: 'Hand-Cut Tagliolini',
    note: 'wild mushroom, aged parmesan, thyme',
    price: '₹ 650',
  },
  {
    course: 'Third',
    dish: 'Wood-Fired Sea Bream',
    note: 'fennel ash, citrus butter, sea grapes',
    price: '₹ 980',
  },
  {
    course: 'Fourth',
    dish: 'Slow Roast Lamb Rack',
    note: 'burnt onion jus, heirloom carrot, sorrel',
    price: '₹ 1,240',
  },
  {
    course: 'Dessert',
    dish: 'Dark Chocolate & Sichuan Pepper',
    note: 'olive oil crumble, blood orange',
    price: '₹ 480',
  },
]

const ALACARTE = [
  { dish: 'Burrata, Charred Peach & Basil Oil', price: '₹ 560' },
  { dish: 'Slow-Braised Short Rib, Root Mash', price: '₹ 1,120' },
  { dish: 'Grilled Prawns, Nduja Butter', price: '₹ 890' },
  { dish: 'Truffle & Wild Mushroom Risotto', price: '₹ 740' },
  { dish: 'Charcoal Roasted Cauliflower, Tahini', price: '₹ 480' },
  { dish: 'Basque Burnt Cheesecake', price: '₹ 380' },
]

export default function Menu() {
  const [tab, setTab] = useState('tasting')

  return (
    <section id="menu" className="relative bg-ink text-ivory overflow-hidden">
      <div className="absolute inset-0 grain-overlay pointer-events-none" />
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-24 md:py-36 relative">
        <Reveal className="text-center mb-14">
          <p className="font-mono text-brass text-xs tracking-widest2 uppercase mb-4">
            The Menu
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-6">
            A table set in courses
          </h2>
          <div className="inline-flex border border-brass/30 font-mono text-xs uppercase tracking-widest">
            <button
              onClick={() => setTab('tasting')}
              className={`px-6 py-3 transition-colors ${
                tab === 'tasting' ? 'bg-brass text-ink' : 'text-ivory/70 hover:text-brasslight'
              }`}
            >
              Tasting Menu
            </button>
            <button
              onClick={() => setTab('alacarte')}
              className={`px-6 py-3 transition-colors border-l border-brass/30 ${
                tab === 'alacarte' ? 'bg-brass text-ink' : 'text-ivory/70 hover:text-brasslight'
              }`}
            >
              À La Carte
            </button>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          {tab === 'tasting' ? (
            <motion.div
              key="tasting"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-center text-ivory/55 text-sm mb-12 font-body">
                Six courses, paced across the evening &middot; ₹ 3,200 per guest
                &middot; wine pairing ₹ 1,800
              </p>
              <ol className="space-y-0">
                {COURSES.map((c, i) => (
                  <Reveal as="li" key={c.dish} delay={i * 0.06}>
                    <div className="flex items-baseline gap-4 md:gap-6 py-5 border-b border-ivory/10">
                      <span className="font-mono text-brasslight text-[11px] tracking-widest uppercase w-24 md:w-28 shrink-0">
                        {c.course}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-baseline">
                          <h3 className="font-display text-lg md:text-xl">{c.dish}</h3>
                          <span className="dotted-leader-light hidden sm:block" />
                          <span className="font-mono text-sm text-brasslight shrink-0">
                            {c.price}
                          </span>
                        </div>
                        <p className="text-ivory/50 text-sm mt-1">{c.note}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </motion.div>
          ) : (
            <motion.div
              key="alacarte"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid sm:grid-cols-2 gap-x-10"
            >
              {ALACARTE.map((c, i) => (
                <Reveal key={c.dish} delay={i * 0.05}>
                  <div className="flex items-baseline py-5 border-b border-ivory/10">
                    <h3 className="font-display text-lg">{c.dish}</h3>
                    <span className="dotted-leader-light hidden sm:block" />
                    <span className="font-mono text-sm text-brasslight shrink-0">{c.price}</span>
                  </div>
                </Reveal>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal className="text-center mt-12">
          <p className="text-ivory/45 text-xs font-body">
            Menu changes with the season. Please tell your server of any
            allergies before ordering.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
