import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BackLink from './BackLink';
import PageMotion, { PageItem } from './PageMotion';
import PageHeader from './PageHeader';
import PartnerCta from './PartnerCta';
import { pageShell } from '../lib/ui';
import { useFitText } from '../lib/useFitText';

const eventNavigation = [
  { to: '/events/animal-shelter-support', label: 'Community' },
  { to: '/events/educational-outreach', label: 'Outreach' },
  { to: '/events/webinars-seminars', label: 'Learning' }
];

type EventPageLayoutProps = {
  title: string;
  description: ReactNode;
  children: ReactNode;
};

export default function EventPageLayout({ title, description, children }: EventPageLayoutProps) {
  const { pathname } = useLocation();
  const { containerRef: linksContainerRef, textRef: linksRef } = useFitText<
    HTMLDivElement,
    HTMLDivElement
  >(pathname);

  return (
    <PageMotion>
      <section className={pageShell}>
        <PageItem>
          {/* One row like PageEyebrow; the links shrink to fit (see useFitText). The
              "Event Highlights:" label only shows from lg up. */}
          <nav aria-label="Event highlights" className="flex items-center gap-x-1 sm:gap-x-3">
            <BackLink to="/overview" label="Back to Organization Overview" />
            <div ref={linksContainerRef} className="min-w-0 flex-1 [contain:inline-size]">
              <div
                ref={linksRef}
                className="flex w-max items-center gap-x-2 whitespace-nowrap font-monda text-base uppercase tracking-[0.1em] sm:gap-x-3 sm:tracking-[0.2em]"
              >
                <span className="hidden text-[#efe3f0]/80 lg:inline">Event Highlights:</span>
                {eventNavigation.map(({ to, label }, index) => {
                  const isCurrent = pathname === to;

                  return (
                    <span key={to} className="inline-flex items-center gap-2 sm:gap-3">
                      {index > 0 && (
                        <span aria-hidden className="text-[#c68de5]">
                          ·
                        </span>
                      )}
                      <Link
                        to={to}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] ${
                          isCurrent
                            ? 'font-bold text-[#ead9ec]'
                            : 'text-[#efe3f0]/60 hover:text-white'
                        }`}
                      >
                        {label}
                      </Link>
                    </span>
                  );
                })}
              </div>
            </div>
          </nav>
        </PageItem>

        <div className="mt-8">
          <PageHeader title={title} description={description} />
        </div>

        {children}

        <PartnerCta className="mt-10" />
      </section>
    </PageMotion>
  );
}
