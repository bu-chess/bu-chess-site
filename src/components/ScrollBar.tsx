import { useEffect, useRef, useState } from 'react'

const MIN_THUMB = 48 // px — keeps the thumb grabbable on very long pages
const IDLE_DELAY = 1200 // ms after the last scroll before the thumb dims again

/**
 * Overlay scrollbar for the window.
 *
 * The native scrollbar is hidden in index.css because it takes up width, so pages that scroll
 * were narrower than pages that don't and the layout jumped when switching between them.
 * This one floats above the content (takes no width), matches the site's palette, and supports
 * dragging the thumb or clicking the track. Wheel, keyboard and touch scrolling are untouched.
 */
export default function ScrollBar() {
  const trackRef = useRef<HTMLDivElement>(null)
  const thumbRef = useRef<HTMLDivElement>(null)
  const [scrollable, setScrollable] = useState(false)
  const [active, setActive] = useState(false)
  const [dragging, setDragging] = useState(false)

  // Position/size the thumb. Written straight to the DOM so scrolling doesn't re-render React.
  useEffect(() => {
    let frame = 0
    let idleTimer: number | undefined

    const update = () => {
      frame = 0
      const track = trackRef.current
      const thumb = thumbRef.current
      if (!track || !thumb) return

      const { scrollHeight, clientHeight } = document.documentElement
      const maxScroll = scrollHeight - clientHeight
      setScrollable(maxScroll > 1)
      if (maxScroll <= 1) return

      const trackHeight = track.clientHeight
      const thumbHeight = Math.max(MIN_THUMB, (clientHeight / scrollHeight) * trackHeight)
      const offset = (window.scrollY / maxScroll) * (trackHeight - thumbHeight)

      thumb.style.height = `${thumbHeight}px`
      thumb.style.transform = `translateY(${offset}px)`
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const onScroll = () => {
      schedule()
      setActive(true)
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => setActive(false), IDLE_DELAY)
    }

    // Page height changes on route transitions and as images load, not only on window resize
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', schedule)
    update()

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(idleTimer)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  // Dragging the thumb maps pointer movement onto the page's scroll range
  const onThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current
    const thumb = thumbRef.current
    if (!track || !thumb) return
    e.preventDefault()
    e.stopPropagation()

    const startY = e.clientY
    const startScroll = window.scrollY
    const { scrollHeight, clientHeight } = document.documentElement
    const ratio = (scrollHeight - clientHeight) / (track.clientHeight - thumb.clientHeight)

    const onMove = (ev: PointerEvent) => window.scrollTo(0, startScroll + (ev.clientY - startY) * ratio)
    const onUp = () => {
      setDragging(false)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }

    setDragging(true)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  // Clicking the empty track pages up/down, like a native scrollbar
  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const thumb = thumbRef.current
    if (!thumb) return
    const above = e.clientY < thumb.getBoundingClientRect().top
    window.scrollBy({ top: (above ? -1 : 1) * window.innerHeight * 0.9, behavior: 'smooth' })
  }

  const highlighted = active || dragging

  return (
    <div
      ref={trackRef}
      aria-hidden
      onPointerDown={onTrackPointerDown}
      className={`
        group fixed bottom-2 right-0.5 top-2 z-[60] hidden w-3 select-none
        transition-opacity duration-300
        [@media(pointer:fine)]:block
        ${scrollable ? 'opacity-100' : 'pointer-events-none opacity-0'}
      `}
    >
      <div
        ref={thumbRef}
        onPointerDown={onThumbPointerDown}
        className="absolute inset-x-0 top-0 flex cursor-pointer justify-center will-change-transform"
      >
        <div
          className={`
            h-full rounded-full transition-[width,background-color] duration-200
            group-hover:w-2 group-hover:bg-[#c68de5]/80
            ${dragging ? 'w-2 bg-[#c68de5]' : highlighted ? 'w-1.5 bg-[#c68de5]/60' : 'w-1.5 bg-[#c68de5]/30'}
          `}
        />
      </div>
    </div>
  )
}
