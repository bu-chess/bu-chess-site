// Frosted-glass card that matches the navbar's look
export const glassCard =
  'rounded-[24px] border border-white/15 bg-[#8f7ca0]/15 shadow-[0_16px_50px_rgba(8,3,22,0.22)] backdrop-blur-md';

// Shared page shell: clears the fixed navbar and matches its width exactly
// (keep in sync with the navbar's `w-[calc(100%-2rem)] sm:w-[calc(100%-5rem)] max-w-[1920px]`)
export const pageShell =
  'relative z-10 mx-auto w-[calc(100%-2rem)] max-w-[1920px] px-4 pb-20 pt-28 text-white sm:w-[calc(100%-5rem)] sm:px-6 sm:pb-24 sm:pt-36 lg:px-9';

// Frame shapes for event photos; the frame (not the photo) decides the shape
export const eventMedia = {
  hero: 'aspect-video',
  poster: 'aspect-square',
  tile: 'aspect-[4/3]',
  pair: 'aspect-[4/3] sm:aspect-[3/2]'
};

// Gallery thumbnails and posters: 2 columns on phones, 3 from tablets up
export const eventGalleryGrid =
  'grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-7 lg:gap-x-6';

// Photos shown two-up: stacked on phones, side by side from tablets up
export const eventPairGrid =
  'grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7 lg:gap-x-6';

// A one-line row that scrolls sideways when it doesn't fit. It bleeds into `pageShell`'s side
// padding so items scroll to the edge, where they fade out to hint there's more.
export const horizontalScrollStrip =
  'flex-nowrap overflow-x-auto overscroll-x-contain -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-9 lg:px-9 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,#000_1rem,#000_calc(100%-1rem),transparent)]';

// Google Form behind every "Partner with us" button
export const PARTNER_FORM_URL = 'https://forms.gle/Z143sarhGtVUSSw9A';
