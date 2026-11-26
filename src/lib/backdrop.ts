import type { CSSProperties } from 'react'
import { useLocation } from 'react-router-dom'
import { useMediaQuery } from './useMediaQuery'

// Desktop: molecule artwork on the homepage, plain backdrop on every other page
import desktopHomeBackground from '../assets/images/desktop-background.svg'
import desktopDefaultBackground from '../assets/images/default-background.svg'

// Mobile: same idea. The homepage artwork has its molecules at the top; the other pages get the
// matching pink/lavender gradient without molecules, so content cards stay easy to read.
import mobileHomeBackground from '../assets/images/mobile-background.svg'
import mobileDefaultBackground from '../assets/images/default-mobile-bg.svg'

// Phones and portrait tablets get the tall mobile artwork; landscape screens keep the desktop ones
export const MOBILE_BACKDROP_QUERY = '(max-width: 1023px) and (orientation: portrait)'

// Both mobile backgrounds are light (white → pink → lavender) but the site's text is light too, so a plum
// tint sits on top of them: dark enough for white text, but warm so they still read as pink.
// Tweak the alpha values (0–1) to make it lighter or darker; the navbar's scroll fade follows automatically.
const MOBILE_TINT =
  'linear-gradient(180deg, rgba(64,20,62,0.78) 0%, rgba(64,20,62,0.7) 45%, rgba(64,20,62,0.58) 100%)'

/** Both backgrounds a visitor can see on this kind of screen, so they can be loaded ahead of time. */
export function backgroundsFor(isMobile: boolean) {
  return isMobile
    ? [mobileHomeBackground, mobileDefaultBackground]
    : [desktopHomeBackground, desktopDefaultBackground]
}

/**
 * The page background for the current screen and route. Shared by <Backdrop /> and the navbar's
 * scroll fade, so the fade is painted with exactly the same background and blends in seamlessly.
 */
export function useBackdrop() {
  const { pathname } = useLocation()
  const isMobile = useMediaQuery(MOBILE_BACKDROP_QUERY)

  const isHome = pathname === '/'

  const image = isMobile
    ? isHome
      ? mobileHomeBackground
      : mobileDefaultBackground
    : isHome
      ? desktopHomeBackground
      : desktopDefaultBackground

  const style: CSSProperties = {
    backgroundColor: '#1a0f2e',
    // Quoted url(): small SVGs (under 4 KB) are inlined by Vite as data: URLs containing spaces and
    // brackets, which break an unquoted url()
    backgroundImage: isMobile ? `${MOBILE_TINT}, url("${image}")` : `url("${image}")`,
    // Mobile homepage: anchor to the top, where the molecules are, so they're never cropped off
    backgroundPosition: isMobile ? (isHome ? 'center top' : 'center bottom') : 'center center',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
  }

  return { image, isMobile, style }
}
