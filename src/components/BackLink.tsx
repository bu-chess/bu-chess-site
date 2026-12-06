import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

type BackLinkProps = {
  to: string;
  /** Screen reader label, e.g. "Back to Home" */
  label: string;
};

/** Round back arrow shown before a page's eyebrow / breadcrumb text. */
export default function BackLink({ to, label }: BackLinkProps) {
  return (
    <Link
      to={to}
      aria-label={label}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#dba4eb] transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb]"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden />
    </Link>
  );
}
