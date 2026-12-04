import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { PARTNER_FORM_URL } from '../lib/ui'
import { EASE_OUT } from '../lib/motion'
import { useMediaQuery } from '../lib/useMediaQuery'
import { useBackdrop } from '../lib/backdrop'
import { BackdropLayers } from './Backdrop'

// Mobile scroll fade: fully covers the navbar area, then fades out just below it
const MOBILE_FADE_MASK = 'linear-gradient(to bottom, #000 0, rgba(0,0,0,0.9) 3.5rem, transparent 6.5rem)'

// Navbar surface: frosted glass at the top of the page, more solid once scrolled (or menu open).
// Desktop sits on the dark violet artwork; mobile sits on the pink artwork, so it uses plum tones.
const DESKTOP_GLASS = 'border-white/20 bg-[#8f7ca0]/35 shadow-[0_16px_50px_rgba(8,3,22,0.22)] backdrop-blur-md'
const DESKTOP_SOLID = 'border-white/15 bg-[#2a1c45]/85 shadow-[0_18px_50px_rgba(8,3,22,0.45)] backdrop-blur-xl'
const MOBILE_GLASS = 'border-white/25 bg-[#c98fc4]/25 shadow-[0_16px_50px_rgba(40,8,38,0.2)] backdrop-blur-md'
const MOBILE_SOLID = 'border-white/20 bg-[#5a2a58]/80 shadow-[0_18px_50px_rgba(40,8,38,0.35)] backdrop-blur-xl'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/pages', label: 'Pages' },
  { to: '/about', label: 'About' }
]

// Page names for the mobile "you are here" label: the nav links plus pages reached from elsewhere.
// Add new routes here so they get a label too (unknown routes, e.g. 404, show no label).
const pageNames: Record<string, string> = {
  ...Object.fromEntries(navItems.map((item) => [item.to, item.label])),
  '/overview': 'Overview',
  '/events': 'Events',
  '/events/animal-shelter-support': 'Shelter Support',
  '/events/educational-outreach': 'Outreach',
  '/events/webinars-seminars': 'Learning',
  '/partners': 'Partners',
  '/contact': 'Contact'
}

const ctaClasses = `
  shrink-0 rounded-xl bg-[#b76bdb] text-white shadow-lg shadow-purple-950/25
  transition hover:bg-[#c27ce3]
  focus:outline-none focus:ring-2 focus:ring-[#dba4eb] focus:ring-offset-2 focus:ring-offset-[#0c0618]
`

export default function Navbar() {
  const { pathname } = useLocation()
  const [hoveredPath, setHoveredPath] = useState<string | null>(null)
  const scrolled = useScrolled()
  const backdrop = useBackdrop()

  // Mobile menu: remembers the page it was opened on, so it closes by itself on navigation.
  // It also closes when the screen grows to the desktop layout (the links are visible there anyway).
  const isDesktop = useMediaQuery('(min-width: 640px)')
  const [menuOpenedOn, setMenuOpenedOn] = useState<string | null>(null)
  const menuOpen = menuOpenedOn === pathname && !isDesktop
  const closeMenu = () => setMenuOpenedOn(null)
  const toggleMenu = () => setMenuOpenedOn(menuOpen ? null : pathname)

  // Escape closes the menu
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpenedOn(null)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  // Solid style while scrolled, or while the menu is open so its links stay readable over the page
  const solid = scrolled || menuOpen

  // Name of the page the visitor is on, shown (faded) beside the mobile menu icon
  const currentPage = pageNames[pathname]

  return (
    <>
      {/* Top fade: hides page content as it scrolls up under (and above) the navbar */}
      {backdrop.isMobile ? (
        // Mobile: the background is an image, not a flat colour, so the fade repaints the exact same
        // background (same box and same crossfade as <Backdrop />) and a mask fades it out below the navbar
        <div
          aria-hidden
          className={`
            pointer-events-none fixed inset-x-0 top-0 z-40 h-lvh overflow-hidden bg-[#1a0f2e]
            transition-opacity duration-500 ease-out
            ${scrolled ? 'opacity-100' : 'opacity-0'}
          `}
          style={{ maskImage: MOBILE_FADE_MASK, WebkitMaskImage: MOBILE_FADE_MASK }}
        >
          <BackdropLayers />
        </div>
      ) : (
        <div
          aria-hidden
          className={`
            pointer-events-none fixed inset-x-0 top-0 z-40 h-24 sm:h-32 lg:h-36
            bg-gradient-to-b from-[#150b2a] via-[#150b2a]/90 to-transparent
            transition-opacity duration-500 ease-out
            ${scrolled ? 'opacity-100' : 'opacity-0'}
          `}
        />
      )}

      {/* Mobile menu backdrop: dims the page; tapping it closes the menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            aria-hidden
            onClick={closeMenu}
            className="fixed inset-0 z-[45] bg-[#0c0618]/55 sm:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        )}
      </AnimatePresence>

      <header
        className={`
        fixed left-1/2 top-4 z-50 -translate-x-1/2
        flex w-[calc(100%-2rem)] max-w-[1920px] flex-wrap items-center justify-between gap-x-4
        rounded-[22px] border px-4 py-2.5
        font-monda text-[#f2eaf5]
        transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-out
        sm:top-5 sm:w-[calc(100%-5rem)] sm:flex-nowrap sm:px-6 sm:py-3 lg:px-9 lg:py-4
        ${backdrop.isMobile ? (solid ? MOBILE_SOLID : MOBILE_GLASS) : solid ? DESKTOP_SOLID : DESKTOP_GLASS}
      `}
      >
        {/* Logo / Brand */}
        <Link to="/" onClick={closeMenu} className="shrink-0 text-lg tracking-tight sm:text-xl lg:text-[22px]">
          BU CheSS
        </Link>

        {/* Right-side cluster: nav links + CTA on desktop, menu button on phones */}
        <div className="flex items-center gap-6 lg:gap-8">
          {/* Desktop navigation */}
          <nav
            className="hidden items-center gap-7 text-[15px] sm:flex lg:gap-11 lg:text-[17px] xl:gap-14"
            aria-label="Main navigation"
            onMouseLeave={() => setHoveredPath(null)}
          >
            {navItems.map((item) => {
              const isActive = pathname === item.to
              const isHovered = hoveredPath === item.to

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onMouseEnter={() => setHoveredPath(item.to)}
                  className={`relative pb-1 transition-colors ${
                    isActive ? 'text-white' : 'text-[#f2eaf5]/80 hover:text-white'
                  }`}
                >
                  {item.label}

                  {/* Underline: grows/shrinks in place from center, per link — never travels between links */}
                  <motion.span
                    className={`absolute inset-x-0 bottom-0 h-[3px] origin-center rounded-full ${
                      isActive ? 'bg-[#c68de5]' : 'bg-[#c68de5]/50'
                    }`}
                    initial={false}
                    animate={{ scaleX: isActive || isHovered ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  />
                </Link>
              )
            })}
          </nav>

          {/* Desktop partnership CTA */}
          <a
            href={PARTNER_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${ctaClasses} hidden px-5 py-2 text-sm sm:block lg:px-6 lg:text-[15px]`}
          >
            Partner with us
          </a>

          {/* Mobile menu button: the current page's name (faded, so it reads as "you are here" rather than
              a second title) followed by the three lines. Name and icon are one tap target. */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="
              -my-1 -mr-2.5 flex h-11 shrink-0 items-center gap-3 rounded-xl pl-2 pr-2.5 text-[#f2eaf5]
              focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb]
              sm:hidden
            "
          >
            {currentPage && (
              <>
                <span className="sr-only">Current page: </span>
                {/* Slides to the new name when the page changes */}
                <span className="relative overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={currentPage}
                      className="block text-[15px] tracking-tight text-[#f2eaf5]/55"
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: '-100%', opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                    >
                      {currentPage}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </>
            )}
            <span className="sr-only">{menuOpen ? ', close menu' : ', open menu'}</span>
            <MenuIcon open={menuOpen} />
          </button>
        </div>

        {/* Mobile navigation: unfolds inside the navbar card, below the top row */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              id="mobile-menu"
              aria-label="Main navigation"
              className="w-full overflow-hidden sm:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
            >
              <ul className="mt-2.5 flex flex-col gap-1 border-t border-white/10 pb-1 pt-3">
                {navItems.map((item) => {
                  const isActive = pathname === item.to

                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={closeMenu}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-xl px-3 py-3 text-base transition-colors ${
                          isActive ? 'bg-white/10 text-white' : 'text-[#f2eaf5]/80 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {item.label}
                        {isActive && <span aria-hidden className="h-2 w-2 rounded-full bg-[#c68de5]" />}
                      </Link>
                    </li>
                  )
                })}

                {/* On phones the partnership CTA lives in the menu, keeping the top bar uncluttered */}
                <li>
                  <a
                    href={PARTNER_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className={`${ctaClasses} mt-2 block px-4 py-3 text-center text-sm`}
                  >
                    Partner with us
                  </a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

/** Three plain lines that fold into an ✕ while the menu is open. */
function MenuIcon({ open }: { open: boolean }) {
  const bar = 'absolute left-0 h-[2px] w-full rounded-full bg-current'
  const transition = { duration: 0.3, ease: EASE_OUT }

  return (
    <span aria-hidden className="relative block h-4 w-[22px]">
      <motion.span className={`${bar} top-0`} initial={false} animate={open ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }} transition={transition} />
      <motion.span className={`${bar} top-[7px]`} initial={false} animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.4 : 1 }} transition={transition} />
      <motion.span className={`${bar} top-[14px]`} initial={false} animate={open ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }} transition={transition} />
    </span>
  )
}

/** True once the page has scrolled past a few pixels; drives the navbar's "scrolled" styling. */
function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [threshold])

  return scrolled
}
