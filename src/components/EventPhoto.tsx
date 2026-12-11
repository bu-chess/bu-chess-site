import { useEffect, useState, type FocusEvent } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { EASE_OUT } from '../lib/motion';
import { hoverLiftCard } from '../lib/ui';

export type EventPhoto = {
  src: string;
  alt: string;
};

/** How long each photo stays before autoplay moves on (ms) */
const AUTOPLAY_DELAY = 4000;
/** Slideshow crossfade (s): the next photo fades in over the current one */
const CROSSFADE_DURATION = 0.3;
/** Slideshow photos zoom in a little inside their frame on hover (mouse only, not with reduced motion) */
const photoZoomOnHover =
  'transition-transform duration-500 ease-out [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:group-hover/photo:scale-[1.04]';

type FramedPhotoProps = {
  photo: EventPhoto;
  /** Sizing for the frame, e.g. an aspect ratio class or `h-full w-full` */
  className?: string;
  loading?: 'eager' | 'lazy';
  /** Hides the photo from screen readers when the surrounding control already describes it */
  decorative?: boolean;
};

/**
 * A photo cropped to fill a fixed-shape frame, so every photo in a grid or slideshow takes the
 * same space. The lightbox still shows the full, uncropped photo.
 */
export function FramedPhoto({
  photo,
  className = '',
  loading = 'lazy',
  decorative = false
}: FramedPhotoProps) {
  return (
    <div className={`relative overflow-hidden bg-[#1c1030] ${className}`}>
      <img
        src={photo.src}
        alt={decorative ? '' : photo.alt}
        loading={loading}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

/**
 * Magnifying glass shown over a photo that opens the lightbox. Put it inside a positioned
 * element with the `group/photo` class. It shows on hover only where there is a mouse (so a tap
 * on a phone doesn't leave it stuck on screen), and on keyboard focus.
 */
function ZoomHint() {
  return (
    <span
      aria-hidden
      className="
        pointer-events-none absolute left-1/2 top-1/2 z-10 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2
        scale-90 place-items-center rounded-full bg-[#0c0618]/60 text-white opacity-0 shadow-lg backdrop-blur-sm
        transition duration-200
        group-focus-visible/photo:scale-100 group-focus-visible/photo:opacity-100
        [@media(hover:hover)_and_(pointer:fine)]:group-hover/photo:scale-100
        [@media(hover:hover)_and_(pointer:fine)]:group-hover/photo:opacity-100
      "
    >
      <ZoomIn className="h-5 w-5" />
    </span>
  );
}

type EventPhotoButtonProps = {
  photo: EventPhoto;
  onOpen: (photo: EventPhoto) => void;
  /** Frame shape, e.g. one of `eventMedia` from lib/ui */
  frameClassName: string;
  loading?: 'eager' | 'lazy';
};

export function EventPhotoButton({
  photo,
  onOpen,
  frameClassName,
  loading = 'lazy'
}: EventPhotoButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      aria-label={`Enlarge photo: ${photo.alt}`}
      className={`group group/photo relative block w-full overflow-hidden rounded-xl p-0 text-left ${hoverLiftCard} focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0618]`}
    >
      <FramedPhoto
        photo={photo}
        loading={loading}
        decorative
        className={`w-full transition-transform duration-300 group-hover:scale-[1.03] ${frameClassName}`}
      />
      <ZoomHint />
    </button>
  );
}

/**
 * Index state for a looping photo set that advances on its own, pausing while hovered or
 * focused (spread `pauseHandlers` on the container) or while `paused` is set.
 */
function useAutoplay(length: number, paused: boolean) {
  const [index, setIndex] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);

  useEffect(() => {
    if (length < 2 || interactionPaused || paused) return;
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % length),
      AUTOPLAY_DELAY
    );
    return () => window.clearTimeout(timer);
  }, [interactionPaused, paused, index, length]);

  const step = (direction: number) =>
    setIndex((current) => (current + direction + length) % length);

  const pauseHandlers = {
    onMouseEnter: () => setInteractionPaused(true),
    onMouseLeave: () => setInteractionPaused(false),
    onFocusCapture: () => setInteractionPaused(true),
    onBlurCapture: (event: FocusEvent<HTMLElement>) => {
      if (
        !(event.relatedTarget instanceof Node) ||
        !event.currentTarget.contains(event.relatedTarget)
      ) {
        setInteractionPaused(false);
      }
    }
  };

  return { index, setIndex, step, pauseHandlers };
}

function ArrowButtons({
  onStep,
  className
}: {
  onStep: (direction: number) => void;
  className: string;
}) {
  const buttonClass = `absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#0c0618]/75 text-white backdrop-blur transition hover:bg-[#0c0618]/95 [@media(hover:hover)_and_(pointer:fine)]:hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] ${className}`;

  return (
    <>
      <button
        type="button"
        onClick={() => onStep(-1)}
        aria-label="Show previous photo"
        className={`left-3 ${buttonClass}`}
      >
        <ChevronLeft className="h-5 w-5" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => onStep(1)}
        aria-label="Show next photo"
        className={`right-3 ${buttonClass}`}
      >
        <ChevronRight className="h-5 w-5" aria-hidden />
      </button>
    </>
  );
}

type EventPhotoSlideshowProps = {
  photos: EventPhoto[];
  onOpen: (photo: EventPhoto) => void;
  ariaLabel: string;
  /** Must give the slideshow a size, e.g. `aspect-video w-full` */
  className: string;
  paused?: boolean;
};

export function EventPhotoSlideshow({
  photos,
  onOpen,
  ariaLabel,
  className,
  paused = false
}: EventPhotoSlideshowProps) {
  const { index, step, pauseHandlers } = useAutoplay(photos.length, paused);
  const reducedMotion = useReducedMotion();

  if (photos.length === 0) {
    throw new Error(`The ${ariaLabel} slideshow requires at least one photo.`);
  }

  const photo = photos[index];
  const fade = reducedMotion ? 0 : CROSSFADE_DURATION;

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      className={`group relative isolate overflow-hidden rounded-xl bg-[#1c1030] ${className}`}
      {...pauseHandlers}
    >
      {/* Crossfade: the new photo fades in on top while the old one stays fully visible
          underneath, then the old one is removed, so the frame never shows through */}
      <AnimatePresence initial={false}>
        <motion.button
          key={photo.src}
          type="button"
          onClick={() => onOpen(photo)}
          aria-label={`Enlarge photo: ${photo.alt}`}
          className="group/photo absolute inset-0 block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#dba4eb]"
          initial={{ opacity: 0, zIndex: 1 }}
          animate={{ opacity: 1, zIndex: 1, transition: { duration: fade } }}
          exit={{ opacity: 0, zIndex: 0, transition: { opacity: { delay: fade, duration: 0 } } }}
        >
          <FramedPhoto
            photo={photo}
            loading="eager"
            decorative
            className={`h-full w-full ${photoZoomOnHover}`}
          />
          <ZoomHint />
        </motion.button>
      </AnimatePresence>

      {/* Loads the next photo ahead of time so it is ready when the crossfade starts */}
      {photos.length > 1 && (
        <img
          aria-hidden
          alt=""
          src={photos[(index + 1) % photos.length].src}
          decoding="async"
          className="hidden"
        />
      )}

      {photos.length > 1 && <ArrowButtons onStep={step} className="z-10" />}
    </div>
  );
}

type EventPhotoCarouselProps = {
  photos: EventPhoto[];
  onOpen: (photo: EventPhoto) => void;
  ariaLabel: string;
  className?: string;
  paused?: boolean;
};

// Signed distance from the active slide on a circular list, e.g. -1 = previous, 1 = next
function getCarouselOffset(index: number, activeIndex: number, length: number) {
  let offset = (index - activeIndex + length) % length;
  if (offset > length / 2) offset -= length;
  return offset;
}

/**
 * Wide-screen carousel: the active photo in the middle with its neighbours peeking out on both
 * sides. Clicking the middle photo enlarges it; clicking a side photo brings it forward.
 */
export function EventPhotoCarousel({
  photos,
  onOpen,
  ariaLabel,
  className = '',
  paused = false
}: EventPhotoCarouselProps) {
  const { index: activeIndex, setIndex, step, pauseHandlers } = useAutoplay(photos.length, paused);
  const reducedMotion = useReducedMotion();

  if (photos.length === 0) {
    throw new Error(`The ${ariaLabel} carousel requires at least one photo.`);
  }

  const transition = reducedMotion ? { duration: 0 } : { duration: 0.6, ease: EASE_OUT };

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      className={className}
      {...pauseHandlers}
    >
      <div className="relative isolate overflow-hidden">
        {/* Invisible spacer: gives the stage the height of the centre (16:9) slide */}
        <div aria-hidden className="pointer-events-none mx-auto aspect-video w-[62%]" />

        {photos.map((photo, index) => {
          const offset = getCarouselOffset(index, activeIndex, photos.length);
          const distance = Math.abs(offset);
          const isActive = offset === 0;
          const isVisible = distance <= 1;

          return (
            <motion.button
              key={photo.src}
              type="button"
              onClick={() => (isActive ? onOpen(photo) : setIndex(index))}
              aria-label={
                isActive
                  ? `Enlarge photo: ${photo.alt}`
                  : `Show photo ${index + 1} of ${photos.length}`
              }
              aria-hidden={isVisible ? undefined : true}
              tabIndex={isVisible ? 0 : -1}
              className={`group/photo absolute left-[19%] top-0 block h-full w-[62%] overflow-hidden rounded-xl shadow-[0_16px_50px_rgba(8,3,22,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] ${
                isVisible ? '' : 'pointer-events-none'
              }`}
              style={{ zIndex: 10 - distance }}
              initial={false}
              animate={{
                x: `${Math.sign(offset) * Math.min(distance, 2) * 41}%`,
                scale: isActive ? 1 : distance === 1 ? 0.8 : 0.6,
                opacity: isVisible ? 1 : 0,
                filter: isActive ? 'brightness(1)' : 'brightness(0.45)'
              }}
              transition={transition}
            >
              <FramedPhoto
                photo={photo}
                loading={isVisible ? 'eager' : 'lazy'}
                decorative
                className={`h-full w-full ${photoZoomOnHover}`}
              />
              {/* Only the centre photo opens the lightbox; side photos just move forward */}
              {isActive && <ZoomHint />}
            </motion.button>
          );
        })}

        {photos.length > 1 && <ArrowButtons onStep={step} className="z-20" />}
      </div>

      {photos.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setIndex(index)}
              aria-label={`Go to photo ${index + 1} of ${photos.length}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] ${
                index === activeIndex ? 'w-6 bg-[#c68de5]' : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

type EventPhotoLightboxProps = {
  photo: EventPhoto | null;
  onClose: () => void;
};

export function EventPhotoLightbox({ photo, onClose }: EventPhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Enlarged image: ${photo.alt}`}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0c0618]/95 p-4 backdrop-blur-md"
    >
      <button
        type="button"
        aria-label="Close enlarged image"
        onClick={onClose}
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb]"
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
      <img
        src={photo.src}
        alt={photo.alt}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90dvh] max-w-[94vw] object-contain"
      />
    </div>,
    document.body
  );
}
