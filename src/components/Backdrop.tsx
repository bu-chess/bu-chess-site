import { AnimatePresence, motion } from 'motion/react'
import { useBackdrop } from '../lib/backdrop'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

export default function Backdrop() {
  const { image, style } = useBackdrop()

  return (
    // `h-lvh` (largest viewport height) instead of `bottom-0`: on phones the address bar slides away
    // while scrolling, and a background sized to the changing height would visibly jump/rescale.
    // Keep this box in sync with the navbar's mobile scroll fade, which repaints the same background.
    <div className="fixed inset-x-0 top-0 z-0 h-lvh overflow-hidden bg-[#1a0f2e]">
      <AnimatePresence>
        <motion.div
          key={image}
          className="absolute inset-0"
          style={style}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
        />
      </AnimatePresence>
    </div>
  )
}
