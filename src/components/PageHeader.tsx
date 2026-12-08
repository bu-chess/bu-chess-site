import type { ReactNode } from 'react';
import PageEyebrow from './PageEyebrow';
import PageTitle from './PageTitle';
import { PageItem } from './PageMotion';

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  back?: { to: string; label: string };
};

/** Standard page title block: eyebrow, heading, optional intro line. */
export default function PageHeader({ eyebrow, title, description, back }: PageHeaderProps) {
  return (
    <header className="w-full">
      <PageEyebrow text={eyebrow} back={back} />

      <PageItem>
        <PageTitle className="mt-2 sm:mt-3">{title}</PageTitle>
      </PageItem>

      {description && (
        <PageItem>
          {/* Justified only from sm up: on narrow phones it leaves wide gaps */}
          <p className="mt-4 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:mt-5 sm:text-justify sm:text-xl [&_strong]:font-bold [&_strong]:text-[#ead9ec]">
            {description}
          </p>
        </PageItem>
      )}
    </header>
  );
}
