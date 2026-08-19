import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import SplitText from './ui/SplitText'
import MagneticButton from './ui/MagneticButton'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.45, 0.8])

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -top-[12%] h-[124%]">
        <img
          src="/images/rooftop-dusk.jpg"
          alt="Dine N Fine's rooftop terrace at dusk, overlooking the city skyline"
          className="w-full h-full object-cover"
        />
      </motion.div>
      <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-ink" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/40" />
      <div className="absolute inset-0 grain-overlay pointer-events-none" />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-mono text-brasslight text-xs md:text-sm tracking-widest2 uppercase mb-6"
        >
          Est. Vijayapura — Tasting Menu &amp; À La Carte
        </motion.p>

        <h1 className="font-display text-ivory text-[13vw] leading-[0.95] md:text-[7.2vw] md:leading-[0.95] max-w-5xl">
          <SplitText text="Cooking that" delay={0.3} />
          <br />
          <span className="italic text-brasslight">
            <SplitText text="remembers where" delay={0.85} />
          </span>
          <br />
          <SplitText text="it came from." delay={1.5} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="mt-8 max-w-md text-ivory/75 font-body text-base md:text-lg"
        >
          A seven-course table, a rooftop over the city, and a kitchen that
          treats each plate like a sentence worth finishing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <MagneticButton
            as="a"
            href="#reserve"
            className="bg-brass text-ink font-body text-[12px] tracking-[0.25em] uppercase px-8 py-4 hover:bg-brasslight transition-colors"
          >
            Reserve Your Table
          </MagneticButton>
          <a
            href="#menu"
            className="text-ivory/85 font-body text-[12px] tracking-[0.25em] uppercase border-b border-ivory/40 pb-1 hover:border-brasslight hover:text-brasslight transition-colors"
          >
            View Tasting Menu
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.8 }}
        className="absolute bottom-8 inset-x-0 flex justify-center text-ivory/60"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.div>
    </section>
  )
}
