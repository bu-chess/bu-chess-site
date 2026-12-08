import type { Variants } from 'motion/react';

// Fast start, long soft landing
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut', staggerChildren: 0.09, delayChildren: 0.05 }
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.22, ease: 'easeIn' }
  }
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT }
  }
};
