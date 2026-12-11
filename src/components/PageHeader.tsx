import type { ReactNode } from 'react';
import PageEyebrow from './PageEyebrow';
import PageTitle from './PageTitle';
import { PageItem } from './PageMotion';
import { justifiedText, richText } from '../lib/ui';

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
};

/** Standard page title block: eyebrow, heading, optional intro line. */
export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="w-full">
      <PageEyebrow text={eyebrow} />

      <PageItem>
        <PageTitle className="mt-2 sm:mt-3">{title}</PageTitle>
      </PageItem>

      {description && (
        <PageItem>
          <p
            className={`mt-4 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:mt-5 sm:text-xl ${richText} ${justifiedText}`}
          >
            {description}
          </p>
        </PageItem>
      )}
    </header>
  );
}
