import { useCallback, useSyncExternalStore } from 'react'

/**
 * True while the CSS media query matches; re-renders when it starts or stops matching
 * (window resize, device rotation).
 *
 * Prefer Tailwind's `sm:` / `md:` / `lg:` classes for styling. Use this only when the
 * *logic* has to change, e.g. picking a different image or closing the mobile menu.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query]
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  )
}
