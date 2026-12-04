import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
          <nav
            aria-label="Event highlights"
            className="flex flex-wrap items-center gap-x-2 gap-y-2 font-monda text-xs uppercase tracking-wide"
          >
            <Link
              to="/overview"
              aria-label="Back to Organization Overview"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#dba4eb] transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </Link>
            <span className="text-[#efe3f0]/80">Event Highlights:</span>
            {eventNavigation.map(({ to, label }, index) => {
              const isCurrent = pathname === to;

              return (
                <span key={to} className="inline-flex items-center gap-2">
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
