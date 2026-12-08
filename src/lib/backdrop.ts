import type { CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';
import { useMediaQuery } from './useMediaQuery';

// Molecule artwork on the homepage, a plain gradient on every other page
import desktopHomeBackground from '../assets/images/desktop-background.svg';
import desktopDefaultBackground from '../assets/images/default-background.svg';
import mobileHomeBackground from '../assets/images/mobile-background.svg';
import mobileDefaultBackground from '../assets/images/default-mobile-bg.svg';

// Phones and portrait tablets get the tall mobile artwork; landscape screens keep the desktop ones
export const MOBILE_BACKDROP_QUERY = '(max-width: 1023px) and (orientation: portrait)';

// The mobile backgrounds are light, so a plum tint keeps white text readable.
// Adjust the alpha values to make it lighter or darker.
const MOBILE_TINT =
  'linear-gradient(180deg, rgba(64,20,62,0.78) 0%, rgba(64,20,62,0.7) 45%, rgba(64,20,62,0.58) 100%)';

/** Both backgrounds a visitor can see on this kind of screen, so they can be loaded ahead of time. */
export function backgroundsFor(isMobile: boolean) {
  return isMobile
    ? [mobileHomeBackground, mobileDefaultBackground]
    : [desktopHomeBackground, desktopDefaultBackground];
}

/** The background for the current screen and route, shared by <Backdrop /> and the navbar's scroll fade. */
export function useBackdrop() {
  const { pathname } = useLocation();
  const isMobile = useMediaQuery(MOBILE_BACKDROP_QUERY);

  const isHome = pathname === '/';

  const image = isMobile
    ? isHome
      ? mobileHomeBackground
      : mobileDefaultBackground
    : isHome
      ? desktopHomeBackground
      : desktopDefaultBackground;

  const style: CSSProperties = {
    backgroundColor: '#1a0f2e',
    // Quoted: Vite inlines small SVGs as data: URLs, whose spaces and brackets break an unquoted url()
    backgroundImage: isMobile ? `${MOBILE_TINT}, url("${image}")` : `url("${image}")`,
    // The mobile homepage molecules are at the top, so anchor there to keep them in view
    backgroundPosition: isMobile ? (isHome ? 'center top' : 'center bottom') : 'center center',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat'
  };

  return { image, isMobile, style };
}
