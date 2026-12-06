import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BackLink from './BackLink';
import PageMotion, { PageItem } from './PageMotion';
import PageHeader from './PageHeader';
import { glassCard, pageShell, PARTNER_FORM_URL } from '../lib/ui';

const eventNavigation = [
  { to: '/events/animal-shelter-support', label: 'Community' },
  { to: '/events/educational-outreach', label: 'Outreach' },
  { to: '/events/webinars-seminars', label: 'Learning' }
];

type EventPageLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export default function EventPageLayout({ title, description, children }: EventPageLayoutProps) {
  const { pathname } = useLocation();

  return (
    <PageMotion>
      <section className={pageShell}>
        <PageItem>
          {/* Always a single row. Desktop (lg+) matches the PageHeader eyebrow on the
              Overview / Flagship Events pages; on smaller screens the "Event Highlights:" label
              is hidden (the nav's aria-label still names it) and the type steps down so the
              three events always fit on one line, down to 320px phones. */}
          <nav
            aria-label="Event highlights"
            className="flex items-center gap-x-2 whitespace-nowrap font-monda text-[10px] uppercase tracking-[0.06em] min-[380px]:text-xs min-[380px]:tracking-[0.15em] sm:gap-x-3 sm:text-base sm:tracking-[0.2em]"
          >
            <BackLink to="/overview" label="Back to Organization Overview" />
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
                      isCurrent ? 'font-bold text-[#ead9ec]' : 'text-[#efe3f0]/60 hover:text-white'
                    }`}
                  >
                    {label}
                  </Link>
                </span>
              );
            })}
          </nav>
        </PageItem>

        <div className="mt-8">
          <PageHeader title={title} description={description} />
        </div>

        {children}

        <PageItem
          className={`${glassCard} mt-10 flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8`}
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
      </section>
    </PageMotion>
  );
}
