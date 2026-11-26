import { useEffect, useState, type CSSProperties } from 'react'
import { motion } from 'motion/react'
import { backgroundsFor, useBackdrop } from '../lib/backdrop'

// Background crossfade: slow, symmetric ease so a full-screen change never feels abrupt at either end
const FADE = { duration: 0.9, ease: [0.45, 0, 0.55, 1] as const }

export default function Backdrop() {
  const { isMobile } = useBackdrop()

  // Load (and decode) both backgrounds for this screen type up front, so the first page change
  // doesn't have to wait for an image. Phones only fetch the mobile ones, desktops the desktop ones.
  useEffect(() => {
    backgroundsFor(isMobile).forEach(preloadImage)
  }, [isMobile])

  return (
    // `h-lvh` (largest viewport height) instead of `bottom-0`: on phones the address bar slides away
    // while scrolling, and a background sized to the changing height would visibly jump/rescale.
    // Keep this box in sync with the navbar's mobile scroll fade, which repaints the same background.
    <div className="fixed inset-x-0 top-0 z-0 h-lvh overflow-hidden bg-[#1a0f2e]">
      <BackdropLayers />
    </div>
  )
}

type Layer = { id: number; image: string; style: CSSProperties }

/**
 * The background itself, with smooth crossfades between pages.
 *
 * The new background fades in *on top of* the old one, which stays fully visible underneath until the
 * fade is done, so there's no dark dip halfway through (as there is when one fades out while the other
 * fades in). Also used by the navbar's mobile scroll fade, so both change in step.
 */
export function BackdropLayers() {
  const { image, style } = useBackdrop()
  const [layers, setLayers] = useState<Layer[]>(() => [{ id: 0, image, style }])

  // Background changed (new page or screen type): stack a new layer on top
  const top = layers[layers.length - 1]
  if (top.image !== image) {
    setLayers([...layers, { id: top.id + 1, image, style }])
  }

  // Once the top layer is fully visible, the ones underneath are hidden by it and can go
  const onTopVisible = (id: number) => setLayers((current) => (current[current.length - 1].id === id ? [current[current.length - 1]] : current))

  return (
    <>
      {layers.map((layer, i) => (
        <BackdropLayer
          key={layer.id}
          image={layer.image}
          style={i === layers.length - 1 ? style : layer.style}
          onVisible={() => onTopVisible(layer.id)}
        />
      ))}
    </>
  )
}

function BackdropLayer({ image, style, onVisible }: { image: string; style: CSSProperties; onVisible: () => void }) {
  // Only start fading in once the image is decoded, so it fades in whole instead of popping in mid-fade
  const ready = useImageReady(image)

  return (
    <motion.div
      className="absolute inset-0"
      // will-change keeps the layer on the GPU, so large SVG backgrounds aren't repainted every frame
      style={{ ...style, willChange: 'opacity' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={FADE}
      onAnimationComplete={(done) => {
        if (typeof done === 'object' && 'opacity' in done && done.opacity === 1) onVisible()
      }}
    />
  )
}

// ─── Image loading ─────────────────────────────────────────────────────────────

const decoded = new Set<string>()
const pending = new Map<string, Promise<void>>()

/** Downloads and decodes an image once; later calls reuse the same work. */
function preloadImage(src: string) {
  if (decoded.has(src)) return Promise.resolve()
  let promise = pending.get(src)
  if (!promise) {
    const img = new Image()
    img.src = src
    promise = img
      .decode()
      .catch(() => {}) // a failed decode shouldn't block the page: fade in anyway
      .then(() => {
        decoded.add(src)
      })
    pending.set(src, promise)
  }
  return promise
}

function useImageReady(src: string) {
  const [ready, setReady] = useState(() => decoded.has(src))

  useEffect(() => {
    if (ready) return
    let active = true
    preloadImage(src).then(() => active && setReady(true))
    return () => {
      active = false
    }
  }, [src, ready])

  return ready
}
