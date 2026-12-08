import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { itemVariants, pageVariants } from '../lib/motion';
import Footer from './Footer';

/**
 * Wraps a whole page: fades it in/out, staggers any <PageItem> inside it, and adds the footer
 * (pushed to the bottom of the screen on short pages). The homepage passes `footer={false}`.
 */
export default function PageMotion({
  children,
  footer = true
}: {
  children: ReactNode;
  footer?: boolean;
}) {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={footer ? 'flex min-h-dvh flex-col' : undefined}
    >
      {footer ? <div className="flex-1">{children}</div> : children}
      {footer && <Footer />}
    </motion.div>
  );
}

/** A block of page content that rises into place, in render order, when the page enters. */
export function PageItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
