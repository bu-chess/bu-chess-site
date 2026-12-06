import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export type EventPhoto = {
  src: string;
  alt: string;
};

type FramedPhotoProps = {
  photo: EventPhoto;
  /** Sizing for the frame, e.g. an aspect ratio class or `h-full w-full` */
  className?: string;
  loading?: 'eager' | 'lazy';
  /** Hides the photo from screen readers when the surrounding control already describes it */
  decorative?: boolean;
};

/**
 * A photo in a fixed-shape frame. The frame decides the size (not the photo), and the photo
 * is zoomed to fill it edge to edge, trimming whatever overflows (centred). Every photo in a
 * grid or slideshow therefore takes up exactly the same space whatever its original shape;
 * the full, uncropped photo is still shown when it's opened in the lightbox.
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
      className="group block w-full overflow-hidden rounded-xl p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0618]"
    >
      <FramedPhoto
        photo={photo}
        loading={loading}
        decorative
        className={`w-full transition-transform duration-300 group-hover:scale-[1.03] ${frameClassName}`}
      />
    </button>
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
  const [photoIndex, setPhotoIndex] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const photo = photos[photoIndex];

  useEffect(() => {
    if (photos.length < 2 || interactionPaused || paused) return;

    const timer = window.setTimeout(() => {
      setPhotoIndex((current) => (current + 1) % photos.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [interactionPaused, paused, photoIndex, photos.length]);

  if (photos.length === 0) {
    throw new Error(`The ${ariaLabel} slideshow requires at least one photo.`);
  }

  const changePhoto = (direction: number) => {
    setPhotoIndex((current) => (current + direction + photos.length) % photos.length);
  };

  const transitionDuration = reducedMotion ? 0 : 0.35;

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      className={`group relative isolate overflow-hidden rounded-xl ${className}`}
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocusCapture={() => setInteractionPaused(true)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setInteractionPaused(false);
        }
      }}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.button
          key={photo.src}
          type="button"
          onClick={() => onOpen(photo)}
          aria-label={`Enlarge photo: ${photo.alt}`}
          className="absolute inset-0 block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#dba4eb]"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: transitionDuration }}
        >
          <FramedPhoto
            photo={photo}
            loading="eager"
            decorative
            className="h-full w-full"
          />
        </motion.button>
      </AnimatePresence>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => changePhoto(-1)}
            aria-label="Show previous photo"
            className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#0c0618]/75 text-white backdrop-blur transition hover:bg-[#0c0618]/95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => changePhoto(1)}
            aria-label="Show next photo"
            className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#0c0618]/75 text-white backdrop-blur transition hover:bg-[#0c0618]/95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </>
      )}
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
 * Desktop carousel: the active photo sits in the middle with its neighbours peeking out
 * on both sides. Click the middle photo to enlarge it, or a side photo to bring it forward.
 */
export function EventPhotoCarousel({
  photos,
  onOpen,
  ariaLabel,
  className = '',
  paused = false
}: EventPhotoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (photos.length < 2 || interactionPaused || paused) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % photos.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [interactionPaused, paused, activeIndex, photos.length]);

  if (photos.length === 0) {
    throw new Error(`The ${ariaLabel} carousel requires at least one photo.`);
  }

  const changePhoto = (direction: number) => {
    setActiveIndex((current) => (current + direction + photos.length) % photos.length);
  };

  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      className={className}
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocusCapture={() => setInteractionPaused(true)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setInteractionPaused(false);
        }
      }}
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
              onClick={() => (isActive ? onOpen(photo) : setActiveIndex(index))}
              aria-label={
                isActive
                  ? `Enlarge photo: ${photo.alt}`
                  : `Show photo ${index + 1} of ${photos.length}`
              }
              aria-hidden={isVisible ? undefined : true}
              tabIndex={isVisible ? 0 : -1}
              className={`absolute left-[19%] top-0 block h-full w-[62%] overflow-hidden rounded-xl shadow-[0_16px_50px_rgba(8,3,22,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] ${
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
                className="h-full w-full"
              />
            </motion.button>
          );
        })}

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => changePhoto(-1)}
              aria-label="Show previous photo"
              className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#0c0618]/75 text-white backdrop-blur transition hover:bg-[#0c0618]/95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => changePhoto(1)}
              aria-label="Show next photo"
              className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#0c0618]/75 text-white backdrop-blur transition hover:bg-[#0c0618]/95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActiveIndex(index)}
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
