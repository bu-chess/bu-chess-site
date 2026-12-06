import BackLink from './BackLink';
import { PageItem } from './PageMotion';

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Adds a back arrow before the eyebrow */
  back?: { to: string; label: string };
};

/**
 * Standard page title block: small label, large heading, optional intro line.
 * Spans the full content width, like the Organization Overview header.
 */
export default function PageHeader({ eyebrow, title, description, back }: PageHeaderProps) {
  return (
    <header className="w-full">
      {(eyebrow || back) && (
        <PageItem className="flex items-center gap-2">
          {back && <BackLink to={back.to} label={back.label} />}
          {eyebrow && (
            <p className="font-monda text-xs uppercase tracking-[0.2em] text-[#c68de5] sm:text-base">
              {eyebrow}
            </p>
          )}
        </PageItem>
      )}

      <PageItem>
        <h1 className="mt-2 text-[clamp(1.75rem,8vw,2.25rem)] font-extrabold sm:mt-3 leading-[1.1] tracking-tight text-[#ead9ec] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
      </PageItem>

      {description && (
        <PageItem>
          {/* Justified only from sm up: on narrow phones justification leaves wide gaps */}
          <p className="mt-4 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:mt-5 sm:text-justify sm:text-xl">
            {description}
          </p>
        </PageItem>
      )}
    </header>
  );
}
