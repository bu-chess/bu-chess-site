import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

type BackLinkProps = {
  to: string;
  /** Screen reader label, e.g. "Back to Home" */
  label: string;
};

/** Round back arrow before a page's eyebrow. `-ml-2` on phones lines the arrow up with the title. */
export default function BackLink({ to, label }: BackLinkProps) {
  return (
    <Link
      to={to}
      aria-label={label}
      className="-ml-2 grid h-8 w-8 shrink-0 place-items-center rounded-full sm:ml-0 sm:h-9 sm:w-9 text-[#dba4eb] transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb]"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden />
    </Link>
  );
}
