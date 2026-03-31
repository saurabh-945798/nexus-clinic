import * as FramerMotion from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const AnimatedCounter = ({ value, suffix = '', label }) => {
  const ref = useRef(null)
  const count = FramerMotion.useMotionValue(0)
  const inView = FramerMotion.useInView(ref, { once: true, amount: 0.6 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const unsubscribe = count.on('change', (latest) => {
      setDisplayValue(Math.round(latest))
    })

    return () => unsubscribe()
  }, [count])

  useEffect(() => {
    if (!inView) {
      return undefined
    }

    const controls = FramerMotion.animate(count, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
    })

    return () => controls.stop()
  }, [count, inView, value])

  return (
    <div
      ref={ref}
      className="rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-[0_24px_80px_rgba(28,25,23,0.07)] backdrop-blur"
    >
      <p className="font-display text-5xl text-stone-950 sm:text-6xl">
        {displayValue}
        {suffix}
      </p>
      <p className="mt-3 text-sm uppercase tracking-[0.28em] text-stone-500">{label}</p>
    </div>
  )
}

export default AnimatedCounter
