import { useEffect, useState } from 'react'
import * as FramerMotion from 'framer-motion'
import { branding } from '../data/branding'

const MotionDiv = FramerMotion.motion.div
const MotionSpan = FramerMotion.motion.span

const letters = branding.name.split('')

const Preloader = ({ onComplete }) => {
  const [phase, setPhase] = useState('visible')

  useEffect(() => {
    const hideTimer = window.setTimeout(() => {
      setPhase('exit')
    }, 1700)

    const completeTimer = window.setTimeout(() => {
      onComplete()
    }, 2400)

    return () => {
      window.clearTimeout(hideTimer)
      window.clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <FramerMotion.AnimatePresence>
      <MotionDiv
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[120] overflow-hidden bg-[linear-gradient(180deg,#16110f_0%,#2a211c_55%,#4c3b2e_100%)]"
      >
        <MotionDiv
          animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.35, 0.22] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/20 blur-3xl"
        />
        <MotionDiv
          animate={{ x: [0, 30, 0], y: [0, -25, 0] }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          className="absolute right-[-4rem] top-10 h-64 w-64 rounded-full bg-rose-200/12 blur-3xl"
        />

        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <div className="flex h-20 w-20 items-center justify-center rounded-[2rem] border border-white/15 bg-white/8 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <span className="font-display text-5xl leading-none">N</span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-1">
            {letters.map((letter, index) => (
              <MotionSpan
                key={`${letter}-${index}`}
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={
                  phase === 'visible'
                    ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                    : { opacity: 0, y: -16, filter: 'blur(8px)' }
                }
                transition={{
                  duration: 0.55,
                  delay: index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-4xl tracking-[0.08em] sm:text-5xl"
              >
                {letter === ' ' ? '\u00A0' : letter}
              </MotionSpan>
            ))}
          </div>

          <MotionDiv
            initial={{ opacity: 0, y: 12 }}
            animate={
              phase === 'visible'
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.45, delay: 0.45 }}
            className="mt-4 text-xs font-semibold uppercase tracking-[0.34em] text-stone-300"
          >
            Premium doctor-led aesthetics
          </MotionDiv>

          <div className="mt-10 h-px w-48 overflow-hidden rounded-full bg-white/10">
            <MotionDiv
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.4, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
              className="h-full w-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.95),transparent)]"
            />
          </div>
        </div>
      </MotionDiv>
    </FramerMotion.AnimatePresence>
  )
}

export default Preloader
