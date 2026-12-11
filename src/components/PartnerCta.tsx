import { PageItem } from './PageMotion';
import { glassCard, hoverLiftButton, PARTNER_FORM_URL } from '../lib/ui';
import { useFitText } from '../lib/useFitText';

/** "Want to be part of our next event?" card that closes the event pages. */
export default function PartnerCta({ className = '' }: { className?: string }) {
  // Phones: the heading stays on one line, scaled down to fit (see useFitText). The fit sets the
  // font size on the text block, and the subtitle is sized in em from it, so it stays smaller.
  // From sm up both wrap normally, so nothing is scaled.
  const { containerRef, textRef } = useFitText<HTMLDivElement, HTMLDivElement>();

  return (
    <PageItem
      className={`${glassCard} flex flex-col items-start gap-5 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 ${className}`}
    >
      <div ref={containerRef} className="w-full min-w-0 [contain:inline-size] sm:w-auto sm:[contain:none]">
        <div ref={textRef} className="w-max text-xl sm:w-auto sm:text-2xl">
          <h2 className="whitespace-nowrap font-bold leading-[1.4] text-[#ead9ec] sm:whitespace-normal sm:leading-8">
            Want to be part of our next event?
          </h2>
          {/* w-0 min-w-full: wraps within the heading's width instead of widening the block */}
          <p className="mt-1.5 w-0 min-w-full text-[max(0.6875rem,0.8em)] leading-normal text-[#efe3f0]/80 sm:mt-2 sm:w-auto sm:min-w-0 sm:text-base">
            Join us as a sponsor, partner, or collaborator.
          </p>
        </div>
      </div>
      <a
        href={PARTNER_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full shrink-0 rounded-full bg-[#ad63cf] px-7 py-3 text-center font-bold text-[#f8eafa] shadow-lg shadow-purple-950/30 transition hover:bg-[#bd75dc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0618] sm:w-auto sm:py-2.5 ${hoverLiftButton}`}
      >
        Partner with us
      </a>
    </PageItem>
  );
}
