import { PageItem } from './PageMotion';
import { glassCard, PARTNER_FORM_URL } from '../lib/ui';

/** "Want to be part of our next event?" card that closes the event pages. */
export default function PartnerCta({ className = '' }: { className?: string }) {
  return (
    <PageItem
      className={`${glassCard} flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 ${className}`}
    >
      <div>
        <h2 className="text-xl font-bold text-[#ead9ec] sm:text-2xl">
          Want to be part of our next event?
        </h2>
        <p className="mt-2 text-[15px] text-[#efe3f0]/80 sm:text-base">
          Join us as a sponsor, partner, or collaborator.
        </p>
      </div>
      <a
        href={PARTNER_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full shrink-0 rounded-full bg-[#ad63cf] px-7 py-3 text-center font-bold text-[#f8eafa] shadow-lg shadow-purple-950/30 transition hover:bg-[#bd75dc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0618] sm:w-auto sm:py-2.5"
      >
        Partner with us
      </a>
    </PageItem>
  );
}
