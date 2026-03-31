import { useState } from 'react'
import * as FramerMotion from 'framer-motion'

const MotionLink = FramerMotion.motion.a
const MotionSpan = FramerMotion.motion.span

const variants = {
  primary:
    'bg-stone-950 text-white shadow-[0_16px_40px_rgba(41,37,36,0.18)] hover:bg-stone-800',
  light:
    'border border-white bg-white text-stone-950 shadow-[0_18px_50px_rgba(0,0,0,0.22)] hover:bg-stone-100',
  secondary:
    'border border-stone-300 bg-white/80 text-stone-900 hover:border-stone-400 hover:bg-white',
}

const Button = ({
  children,
  href = '#',
  variant = 'primary',
  className = '',
  showIcon = true,
}) => {
  const [hovered, setHovered] = useState(false)

  return (
    <MotionLink
      href={href}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      className={`group inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-[0.02em] transition duration-300 ${variants[variant]} ${className}`}
    >
      <span className="relative flex items-center gap-3">
        <span>{children}</span>
        {showIcon ? (
          <MotionSpan
            animate={{ x: hovered ? 3 : 0, opacity: hovered ? 1 : 0.8 }}
            transition={{ duration: 0.22 }}
            className="text-base"
          >
            +
          </MotionSpan>
        ) : null}
      </span>
    </MotionLink>
  )
}

export default Button
