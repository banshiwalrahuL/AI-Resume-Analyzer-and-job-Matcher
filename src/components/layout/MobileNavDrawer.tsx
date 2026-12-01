import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { GlassNav } from '@/components/glass'
import { Logo } from '@/components/common/Logo'
import { useDialogBehavior } from '@/hooks/useDialogBehavior'
import { paths } from '@/routes/paths'
import { backdropFade, springSoft } from '@/utils/motion'
import { appNavItems } from './navItems'

interface MobileNavDrawerProps {
  open: boolean
  onClose: () => void
}

/** Slide-in navigation for phones. Behaves as a modal: focus is trapped and Escape closes it. */
export function MobileNavDrawer({ open, onClose }: MobileNavDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const onKeyDown = useDialogBehavior(open, onClose, panelRef)

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-[rgb(4_7_14/0.56)] backdrop-blur-sm md:hidden"
          variants={backdropFade}
          initial="hidden"
          animate="visible"
          exit="exit"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            tabIndex={-1}
            onKeyDown={onKeyDown}
            className="absolute inset-y-3 left-3 w-[min(20rem,calc(100vw-1.5rem))] outline-none"
            initial={{ x: '-110%' }}
            animate={{ x: 0 }}
            exit={{ x: '-110%' }}
            transition={springSoft}
          >
            <GlassNav
              aria-label="Main navigation"
              items={appNavItems}
              onNavigate={onClose}
              className="h-full"
              header={
                <div className="flex items-center justify-between pt-2 pr-1 pl-2">
                  <Logo to={paths.dashboard} />
                  <button type="button" onClick={onClose} aria-label="Close navigation menu" className="glass-btn glass-btn--ghost size-10 !p-0">
                    <X className="size-5" aria-hidden="true" />
                  </button>
                </div>
              }
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
