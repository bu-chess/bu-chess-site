import BackLink from './BackLink';
import { PageItem } from './PageMotion';
import { useFitText } from '../lib/useFitText';

type PageEyebrowProps = {
  text?: string;
  back?: { to: string; label: string };
};

/** Optional back arrow plus a small uppercase label, kept on one line (see useFitText). */
export default function PageEyebrow({ text, back }: PageEyebrowProps) {
  const { containerRef, textRef } = useFitText<HTMLDivElement, HTMLParagraphElement>(text);

  if (!text && !back) return null;

  return (
    <PageItem className="flex items-center gap-1 sm:gap-2">
      {back && <BackLink to={back.to} label={back.label} />}
      {text && (
        <div ref={containerRef} className="min-w-0 flex-1 [contain:inline-size]">
          <p
            ref={textRef}
            className="w-max whitespace-nowrap font-monda text-xs uppercase leading-normal tracking-[0.1em] text-[#c68de5] sm:text-base sm:tracking-[0.2em]"
          >
            {text}
          </p>
        </div>
      )}
    </PageItem>
  );
}
