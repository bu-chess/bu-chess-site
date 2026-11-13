import type { CSSProperties } from 'react'
import { useLocation } from 'react-router-dom'
import homeBackground from '../assets/images/desktop-background.svg'
import defaultBackground from '../assets/images/default-background.svg'
import mobileBackgroundUpright from '../assets/images/mobile-bg.svg'
import mobileBackgroundFlipped from '../assets/images/mobile-bg-flipped.svg'
import { useMediaQuery } from './useMediaQuery'

// EXPERIMENT: true = mobile artwork upside down (molecules at the top), false = original orientation.
// Once you've decided, delete the image you're not using and this switch.
const FLIP_MOBILE_BACKGROUND = true
const mobileBackground = FLIP_MOBILE_BACKGROUND ? mobileBackgroundFlipped : mobileBackgroundUpright

// Phones and portrait tablets get the tall mobile artwork; landscape screens keep the desktop ones
export const MOBILE_BACKDROP_QUERY = '(max-width: 1023px) and (orientation: portrait)'

// The mobile artwork is light (white → pink → lavender) but the site's text is light too, so a plum
// tint sits on top of it: dark enough for white text, but warm so the artwork still reads as pink.
// Tweak the alpha values (0–1) to make it lighter or darker; the navbar's scroll fade follows automatically.
const MOBILE_TINT =
  'linear-gradient(180deg, rgba(64,20,62,0.78) 0%, rgba(64,20,62,0.7) 45%, rgba(64,20,62,0.58) 100%)'

/**
 * The page background for the current screen and route. Shared by <Backdrop /> and the navbar's
 * scroll fade, so the fade is painted with exactly the same background and blends in seamlessly.
 */
export function useBackdrop() {
  const { pathname } = useLocation()
  const isMobile = useMediaQuery(MOBILE_BACKDROP_QUERY)

  const image = isMobile ? mobileBackground : pathname === '/' ? homeBackground : defaultBackground

  const style: CSSProperties = {
    backgroundColor: '#1a0f2e',
    backgroundImage: isMobile ? `${MOBILE_TINT}, url(${image})` : `url(${image})`,
    // Anchor the mobile artwork on the edge where its molecules are, so they're never cropped off
    backgroundPosition: isMobile ? (FLIP_MOBILE_BACKGROUND ? 'center top' : 'center bottom') : 'center center',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
  }

  return { image, isMobile, style }
}
