import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUp } from '@/utils/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds to wait before the reveal starts, for staggering siblings. */
  delay?: number
}

/** Fades content up once as it scrolls into view. Reduced-motion users get a fade only. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}
