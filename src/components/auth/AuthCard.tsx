import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { GlassPanel } from '@/components/glass'
import { popIn } from '@/utils/motion'

interface AuthCardProps {
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
}

export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <motion.div variants={popIn} initial="hidden" animate="visible" className="w-full max-w-md">
      <GlassPanel variant="primary" padding="lg">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {description && <p className="text-secondary mt-2 text-sm leading-relaxed">{description}</p>}
        <div className="mt-6">{children}</div>
      </GlassPanel>
      {footer && <p className="text-secondary text-on-wallpaper mt-5 text-center text-sm">{footer}</p>}
    </motion.div>
  )
}
