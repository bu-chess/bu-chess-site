// Frosted-glass card that matches the navbar's look
export const glassCard =
  'rounded-[24px] border border-white/15 bg-[#8f7ca0]/15 shadow-[0_16px_50px_rgba(8,3,22,0.22)] backdrop-blur-md'

// Shared page shell: clears the fixed navbar and matches its width exactly
// (keep in sync with the navbar's `w-[calc(100%-2rem)] sm:w-[calc(100%-5rem)] max-w-[1920px]`)
export const pageShell =
  'relative z-10 mx-auto w-[calc(100%-2rem)] max-w-[1920px] px-4 pb-20 pt-28 text-white sm:w-[calc(100%-5rem)] sm:px-6 sm:pb-24 sm:pt-36 lg:px-9'

// Event photo sizing, shared by every event page so photos scale the same way everywhere.
// Media always spans the full content width; the frame (not the photo) decides the shape.
export const eventMedia = {
  // Main slideshow / carousel photo
  hero: 'aspect-video',
  // Square social-media posters
  poster: 'aspect-square',
  // Gallery thumbnails
  tile: 'aspect-[4/3]',
  // Photos shown two-up (single column on phones)
  pair: 'aspect-[4/3] sm:aspect-[3/2]'
}

// Grid for gallery thumbnails and posters: 2 columns on phones, 3 from tablets up
export const eventGalleryGrid = 'grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-7 lg:gap-x-6'

// Grid for photos shown two-up: stacked on phones, side by side from tablets up
export const eventPairGrid = 'grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7 lg:gap-x-6'

// A row that never wraps and scrolls sideways when it doesn't fit (mainly phones).
// It bleeds into the page shell's side padding (matching `pageShell`'s px-4 / sm:px-6 / lg:px-9)
// so items scroll right to the edge, where they fade out to hint there's more.
// Scrollbar hidden; touch/trackpad scrolling still works. When everything fits, it looks static.
export const horizontalScrollStrip =
  'flex-nowrap overflow-x-auto overscroll-x-contain -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-9 lg:px-9 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,#000_1rem,#000_calc(100%-1rem),transparent)]'

// External Google Form used by every "Partner with us" button
export const PARTNER_FORM_URL = 'https://forms.gle/Z143sarhGtVUSSw9A'
