import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { personal } from '../../config/personal';
import { useI18n } from '../../lib/i18n';

interface EcosystemPageShellProps {
  kicker: string;
  title: string;
  description: string;
  aside?: ReactNode;
  children: ReactNode;
}

const ECOSYSTEM_LINKS = [
  { label: 'Archive', to: '/archive' },
  { label: 'Opportunities', to: '/opportunities' },
  { label: 'Decisions', to: '/decisions' },
  { label: 'Library', to: '/library' },
  { label: 'Pipeline', to: '/pipeline' },
  { label: 'Talks', to: '/talks' },
  { label: 'Build Log', to: '/updates' },
  { label: 'Insights', to: '/insights' },
  { label: 'Privacy', to: '/privacy' }
];

export default function EcosystemPageShell({
  kicker,
  title,
  description,
  aside,
  children
}: EcosystemPageShellProps) {
  const { pathname } = useLocation();
  const { t } = useI18n();

  return (
    <main id="main-content" className="min-h-screen bg-[#08090A] pt-28 md:pt-36 pb-28">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>{t.backToPortfolio}</span>
          </Link>
          <span className="text-[11px] font-mono text-[#74777C]">{t.ecosystemLabel}</span>
        </div>

        {/* Calm horizontal ecosystem switcher */}
        <nav
          aria-label="Digital ecosystem modules"
          className="mt-6 flex items-center gap-x-5 gap-y-2 overflow-x-auto pb-3 border-b border-white/[0.06] text-xs"
        >
          {ECOSYSTEM_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 pb-1 transition-colors ${
                  active
                    ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                    : 'text-[#74777C] hover:text-[#A4A6AA]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <header className="mt-10 pb-12 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#74777C] mb-3">{kicker}</p>
            <h1 className="text-[clamp(2.1rem,4.4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F3F3F1]">
              {title}
            </h1>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#A4A6AA]">
              {description}
            </p>
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </header>

        {children}

        <footer className="mt-20 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#74777C]">
          <Link to="/" className="text-sm font-semibold tracking-[0.2em] text-[#F3F3F1]">
            {personal.wordmark}
          </Link>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-[#F3F3F1] transition-colors">
              Privacy &amp; Security
            </Link>
            <Link to="/admin" className="hover:text-[#F3F3F1] transition-colors">
              Local Studio
            </Link>
            <span>© {new Date().getFullYear()} {personal.name}</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
