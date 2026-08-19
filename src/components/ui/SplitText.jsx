import { motion, useReducedMotion } from 'framer-motion'

/**
 * SplitText — staggers each word up into place. Used sparingly,
 * on the hero thesis line only, so the effect stays a signature
 * rather than a tic repeated on every heading.
 */
export default function SplitText({ text, className = '', delay = 0, stagger = 0.06 }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')

  if (reduce) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.28em]">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
              delay: delay + i * stagger,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
