import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * MagneticButton — the cursor gently pulls the button toward it
 * within a small radius, in the spirit of Motion Primitives'
 * magnetic-button component. Falls back to a plain hover state
 * for touch devices and reduced-motion users.
 */
export default function MagneticButton({ children, className = '', as: Tag = 'button', ...props }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const reduce = useReducedMotion()
  const MotionTag = motion[Tag] || motion.button

  function handleMove(e) {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    setPos({ x: relX * 0.28, y: relY * 0.35 })
  }

  function handleLeave() {
    setPos({ x: 0, y: 0 })
  }

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 12, mass: 0.2 }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
