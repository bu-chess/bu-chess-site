import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export type EventPhoto = {
  src: string;
  alt: string;
};

type EventPhotoButtonProps = {
  photo: EventPhoto;
  onOpen: (photo: EventPhoto) => void;
  imageClassName: string;
  loading?: 'eager' | 'lazy';
};

export function EventPhotoButton({
  photo,
  onOpen,
  imageClassName,
  loading = 'lazy'
}: EventPhotoButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      aria-label={`Enlarge photo: ${photo.alt}`}
      className="group block w-full overflow-hidden rounded-xl p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0618]"
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading={loading}
        decoding="async"
        className={`block ${imageClassName}`}
      />
    </button>
  );
}

type EventPhotoSlideshowProps = {
  photos: EventPhoto[];
  onOpen: (photo: EventPhoto) => void;
  ariaLabel: string;
  className: string;
  imageClassName: string;
  paused?: boolean;
  naturalSize?: boolean;
};

export function EventPhotoSlideshow({
  photos,
  onOpen,
  ariaLabel,
  className,
  imageClassName,
  paused = false,
  naturalSize = false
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
          className={`${
            naturalSize ? 'relative block h-auto w-full' : 'absolute inset-0 block h-full w-full'
          } focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#dba4eb]`}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: transitionDuration }}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            loading="eager"
            decoding="async"
            className={`${naturalSize ? 'block h-auto w-full' : 'h-full w-full'} ${imageClassName}`}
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
