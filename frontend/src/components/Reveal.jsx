import * as FramerMotion from 'framer-motion'

const Reveal = ({ children, className = '', delay = 0, y = 28 }) => {
  return (
    <FramerMotion.motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </FramerMotion.motion.div>
  )
}

export default Reveal
