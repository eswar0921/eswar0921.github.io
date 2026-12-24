import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/ui/Reveal';

const ECOSYSTEM_MODULES = [
  {
    to: '/archive',
    label: 'Personal Digital Archive',
    detail: 'Searchable knowledge library, notes, diagrams, tags, and public/private visibility.'
  },
  {
    to: '/opportunities',
    label: 'Global Opportunities & Radar',
    detail: 'Public hackathons and events paired with a private deadline tracker.'
  },
  {
    to: '/decisions',
    label: 'Engineering Decision Records',
    detail: 'Six documented ADRs with tradeoffs, performance notes, and system flows.'
  },
  {
    to: '/library',
    label: 'Personal Learning Library',
    detail: 'Books, technical documentation, courses, research papers, and key takeaways.'
  },
  {
    to: '/pipeline',
    label: 'Ideas & Opportunity Pipeline',
    detail: 'Track software and business concepts from problem evaluation to prototype.'
  },
  {
    to: '/talks',
    label: 'Talks & Presentations',
    detail: 'Archive reserved for verified demos, pitch decks, and walkthroughs.'
  },
  {
    to: '/updates',
    label: 'Build in Public',
    detail: 'Honest development log capturing progress, experiments, and lessons learned.'
  },
  {
    to: '/insights',
    label: 'Personal Intelligence Dashboard',
    detail: 'Real typographic snapshot computed directly from live portfolio records.'
  },
  {
    to: '/privacy',
    label: 'Privacy & Security Center',
    detail: 'Consent-aware analytics toggle, local data controls, and security transparency.'
  }
];

export default function EcosystemIndexSection() {
  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="relative bg-[#101113] hairline-top py-24 md:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#74777C] mb-4">Living Digital Ecosystem</p>
            <h2
              id="ecosystem-heading"
              className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-medium tracking-[-0.025em] text-[#F3F3F1]"
            >
              Beyond the portfolio showcase.
            </h2>
          </div>
          <p className="text-sm text-[#74777C] max-w-sm">
            Dedicated spaces designed to grow over time without crowding the main showcase.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-0 divide-y divide-white/[0.08] md:divide-y-0">
          {ECOSYSTEM_MODULES.map((mod) => (
            <Link
              key={mod.to}
              to={mod.to}
              className="group py-7 border-b border-white/10 hover:border-white/30 transition-colors flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-medium text-[#F3F3F1] group-hover:opacity-85 transition-opacity">
                  {mod.label}
                </h3>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[#74777C] group-hover:text-[#F3F3F1] transition-colors shrink-0 mt-0.5"
                />
              </div>
              <p className="text-xs leading-[1.65] text-[#A4A6AA]">{mod.detail}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
