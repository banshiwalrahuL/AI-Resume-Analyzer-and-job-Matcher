import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useDialogBehavior } from '@/hooks/useDialogBehavior'
import { cn } from '@/utils/cn'
import { backdropFade, popIn } from '@/utils/motion'

const sizeClass = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' } as const

export interface GlassModalProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children?: ReactNode
  footer?: ReactNode
  size?: keyof typeof sizeClass
}

export function GlassModal({ open, onClose, title, description, children, footer, size = 'md' }: GlassModalProps) {
  const uid = useId()
  const titleId = `${uid}-title`
  const descId = `${uid}-desc`
  const dialogRef = useRef<HTMLDivElement>(null)

  const onKeyDown = useDialogBehavior(open, onClose, dialogRef)

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="glass-modal-backdrop"
          variants={backdropFade}
          initial="hidden"
          animate="visible"
          exit="exit"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descId : undefined}
            tabIndex={-1}
            className={cn('glass glass--floating glass-modal p-5 sm:p-7', sizeClass[size])}
            variants={popIn}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id={titleId} className="text-xl font-semibold tracking-tight">
                  {title}
                </h2>
                {description && (
                  <p id={descId} className="text-secondary mt-1 text-sm">
                    {description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="glass-btn glass-btn--ghost -mt-1 -mr-2 size-10 shrink-0 !p-0"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            {children && <div className="mt-5">{children}</div>}
            {footer && <div className="mt-6 flex flex-wrap justify-end gap-3">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
