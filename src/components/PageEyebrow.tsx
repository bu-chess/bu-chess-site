import { PageItem } from './PageMotion';
import { useFitText } from '../lib/useFitText';

type PageEyebrowProps = {
  text?: string;
};

/** Small uppercase label, kept on one line (see useFitText). The row keeps the height
    the back arrow used to give it, so the spacing below stays the same. */
export default function PageEyebrow({ text }: PageEyebrowProps) {
  const { containerRef, textRef } = useFitText<HTMLDivElement, HTMLParagraphElement>(text);

  if (!text) return null;

  return (
    <PageItem className="flex min-h-8 items-center sm:min-h-9">
      <div ref={containerRef} className="min-w-0 flex-1 [contain:inline-size]">
        <p
          ref={textRef}
          className="w-max whitespace-nowrap font-monda text-xs uppercase leading-normal tracking-[0.1em] text-[#c68de5] sm:text-base sm:tracking-[0.2em]"
        >
          {text}
        </p>
      </div>
    </PageItem>
  );
}
