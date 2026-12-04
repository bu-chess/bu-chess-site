import { PageItem } from './PageMotion';

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

/** Standard page title block: small label, large heading, optional intro line. */
export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="max-w-3xl">
      {eyebrow && (
        <PageItem>
          <p className="font-monda text-xs uppercase tracking-[0.2em] text-[#c68de5] sm:text-base">
            {eyebrow}
          </p>
        </PageItem>
      )}

      <PageItem>
        <h1 className="mt-2 text-[clamp(1.75rem,8vw,2.25rem)] font-extrabold sm:mt-3 leading-[1.1] tracking-tight text-[#ead9ec] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
      </PageItem>

      {description && (
        <PageItem>
          <p className="mt-4 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:mt-5 sm:text-xl">
            {description}
          </p>
        </PageItem>
      )}
    </header>
  );
}
