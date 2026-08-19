import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import MagneticButton from './ui/MagneticButton'

const LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reserve', href: '#reserve' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-ink/95 backdrop-blur-sm border-b border-brass/20' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">
        <a href="#top" className="font-display text-xl md:text-2xl tracking-wide text-ivory">
          Dine <span className="text-brass italic">N</span> Fine
        </a>

        <ul className="hidden md:flex items-center gap-10 font-body text-[13px] tracking-[0.2em] uppercase text-ivory/80">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative py-1 hover:text-brasslight transition-colors group">
                {l.label}
                <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-brass transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <MagneticButton
          as="a"
          href="#reserve"
          className="hidden md:inline-flex items-center border border-brass/70 text-brasslight text-[12px] tracking-[0.25em] uppercase px-6 py-2.5 hover:bg-brass hover:text-ink transition-colors duration-300"
        >
          Book a Table
        </MagneticButton>

        <button
          className="md:hidden text-ivory"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-ink border-t border-brass/20"
          >
            <ul className="flex flex-col px-6 py-6 gap-5 font-body text-sm tracking-[0.2em] uppercase text-ivory/85">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#reserve"
                  onClick={() => setOpen(false)}
                  className="inline-block border border-brass/70 text-brasslight px-5 py-2.5"
                >
                  Book a Table
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
