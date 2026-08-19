import { motion } from 'framer-motion'
import Reveal from './ui/Reveal'

const IMAGES = [
  { src: '/images/rooftop-dusk.jpg', alt: 'Rooftop terrace at dusk overlooking the skyline', span: 'md:col-span-2 md:row-span-2' },
  { src: '/images/open-kitchen.jpg', alt: 'Open kitchen with wood-fired oven', span: '' },
  { src: '/images/lounge-dining.jpg', alt: 'Warm lounge dining room with sculptural pendant lighting', span: '' },
  { src: '/images/courtyard-dining.jpg', alt: 'Sunlit courtyard seating with patterned tile floors', span: 'md:col-span-2' },
  { src: '/images/terrace-exterior.jpg', alt: 'Restaurant exterior terrace with red umbrellas', span: '' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-parchment">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-36">
        <Reveal className="max-w-xl mb-14">
          <p className="font-mono text-brass text-xs tracking-widest2 uppercase mb-4">
            The Room
          </p>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.05]">
            Three rooms, one evening
          </h2>
          <p className="text-stone mt-5 leading-relaxed">
            Start on the rooftop for the light, move to the courtyard for the
            air, finish inside where the kitchen keeps the room warm.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {IMAGES.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.08} className={`relative overflow-hidden group ${img.span}`}>
              <motion.img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-500" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
