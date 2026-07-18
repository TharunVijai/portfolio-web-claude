import { motion } from 'framer-motion'

/**
 * Fades + slides content into view as it enters the viewport.
 * Wrap any section/card with this for a subtle, modern entrance animation.
 */
const Reveal = ({ children, delay = 0, y = 24, className = '' }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
