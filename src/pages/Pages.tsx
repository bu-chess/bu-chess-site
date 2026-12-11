import { ArrowUpRight, Facebook, Instagram, Linkedin } from 'lucide-react';
import type { ComponentType, ReactNode, SVGProps } from 'react';
import PageMotion, { PageItem } from '../components/PageMotion';
import PageHeader from '../components/PageHeader';
import { glassCard, hoverLiftCard, pageShell, richText } from '../lib/ui';

// ─── Page content ──────────────────────────────────────────────────────────────
// Items marked TODO are placeholders.
// Descriptions can mix in bold: write them as JSX, e.g. <>… <strong>bold</strong> …</> (see richText).

type SocialPage = {
  icon: ComponentType<{ className?: string }>;
  platform: string;
  handle: string;
  url: string;
  description: ReactNode;
};

const socialPages: SocialPage[] = [
  {
    icon: Facebook,
    platform: 'Facebook',
    handle: 'BU Chemical Science Society',
    url: 'https://www.facebook.com/BUChemicalScienceSociety',
    // TODO: replace with a short description of what is posted on this page
    description: 'Short description of what followers can find on this page.'
  },
  {
    icon: Instagram,
    platform: 'Instagram',
    handle: '@bu.chess',
    url: 'https://www.instagram.com/bu.chess',
    // TODO: replace with a short description of what is posted on this page
    description: 'Short description of what followers can find on this page.'
  },
  {
    icon: TikTokIcon,
    platform: 'TikTok',
    handle: '@bu.chess',
    url: 'https://www.tiktok.com/@bu.chess',
    // TODO: replace with a short description of what is posted on this page
    description: 'Short description of what followers can find on this page.'
  },
  {
    icon: Linkedin,
    platform: 'LinkedIn',
    handle: 'bu-chemical-science-society',
    url: 'https://www.linkedin.com/company/bu-chemical-science-society/',
    // TODO: replace with a short description of what is posted on this page
    description: 'Short description of what followers can find on this page.'
  }
];

// ───────────────────────────────────────────────────────────────────────────────

export default function Pages() {
  return (
    <PageMotion>
      <section className={pageShell}>
        <PageHeader
          eyebrow="Follow us"
          title="Pages"
          description={
            <>
              Stay updated with the <strong>Bicol University Chemical Science Society</strong> on
              our official social media pages.
            </>
          }
        />

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {socialPages.map((page) => (
            <PageItem key={page.platform} className="h-full">
              <SocialCard page={page} />
            </PageItem>
          ))}
        </div>
      </section>
    </PageMotion>
  );
}

function SocialCard({ page }: { page: SocialPage }) {
  const { icon: Icon, platform, handle, url, description } = page;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${platform}: ${handle} (opens in a new tab)`}
      className={`${glassCard} group flex h-full flex-col p-6 ${hoverLiftCard} hover:border-[#c68de5]/50 hover:bg-[#8f7ca0]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] sm:p-8`}
    >
      {/* Name and handle go below this row, so "Visit page" never squeezes them on narrow cards */}
      <div className="flex items-center justify-between gap-4">
        <span
          aria-hidden
          className="grid h-12 w-12 shrink-0 sm:h-14 sm:w-14 place-items-center rounded-2xl bg-[#ad63cf]/25 transition group-hover:bg-[#ad63cf]/40"
        >
          <Icon className="h-6 w-6 text-[#dba4eb] sm:h-7 sm:w-7" />
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-monda text-sm text-[#dba4eb] transition group-hover:text-white">
          Visit page
          <ArrowUpRight
            className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>

      <div className="mt-4 min-w-0 sm:mt-5">
        <h2 className="text-xl font-bold text-[#ead9ec] sm:text-2xl">{platform}</h2>
        <p className="font-monda text-sm text-[#c68de5] [overflow-wrap:anywhere] sm:truncate">
          {handle}
        </p>
      </div>

      <p className={`mt-3 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:mt-4 sm:text-base ${richText}`}>
        {description}
      </p>
    </a>
  );
}

/** lucide has no TikTok icon, so this one is drawn in the same outline style. */
function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" />
    </svg>
  );
}
