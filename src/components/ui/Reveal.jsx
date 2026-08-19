import { motion, useReducedMotion } from 'framer-motion'

/**
 * Reveal — a scroll-triggered fade/rise primitive in the spirit of
 * Motion Primitives' <AnimatedElement>. Wrap any block to have it
 * ease up into place once it enters the viewport.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 22,
  duration = 0.7,
  className = '',
  as = 'div',
  once = true,
}) {
  const reduce = useReducedMotion()
  const Comp = motion[as] || motion.div

  return (
    <Comp
      className={className}
      initial={reduce ? undefined : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.3 }}
      transition={{ duration, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Comp>
  )
}
