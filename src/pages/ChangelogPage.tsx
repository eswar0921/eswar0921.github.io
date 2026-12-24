import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Rss, Search } from 'lucide-react';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';
import {
  changelogSeed,
  getPublishedChangelog,
  type ChangelogCategory,
  type ChangelogEntry
} from '../config/changelog';
import { loadLocalOverrides } from '../lib/localCmsStore';
import { formatLocaleDate, useI18n } from '../lib/i18n';

const ALL_CATEGORIES: Array<'All' | ChangelogCategory> = [
  'All',
  'Security',
  'Ecosystem',
  'Engineering',
  'Platform',
  'Accessibility',
  'Design'
];

export default function ChangelogPage() {
  const { locale, t } = useI18n();
  const [entries, setEntries] = useState<ChangelogEntry[]>(() => {
    const stored = loadLocalOverrides().changelog;
    return getPublishedChangelog(stored ?? changelogSeed);
  });
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | ChangelogCategory>('All');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Changelog — ESWAR';
    const sync = () => {
      const stored = loadLocalOverrides().changelog;
      setEntries(getPublishedChangelog(stored ?? changelogSeed));
    };
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return `${item.version} ${item.title} ${item.description} ${item.category}`
        .toLowerCase()
        .includes(q);
    });
  }, [category, entries, query]);

  return (
    <EcosystemPageShell
      kicker="Release Notes"
      title={t.headings.changelog}
      description="Chronological log of verified updates to this portfolio and personal digital ecosystem. Entries are published explicitly and mirrored to the RSS 2.0 feed."
      aside={
        <a
          href="/changelog.xml"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F3F1] hover:border-white/40 transition-colors"
        >
          <Rss size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>RSS Feed</span>
        </a>
      }
    >
      {/* Controls */}
      <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="relative w-full md:max-w-sm">
          <Search
            size={14}
            strokeWidth={1.5}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777C]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search versions or updates..."
            aria-label="Search changelog entries"
            className="w-full bg-[#101113] border border-white/12 pl-9 pr-4 py-2 text-sm text-[#F3F3F1] placeholder:text-[#74777C] focus:border-white/40 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {ALL_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F3F3F1] text-[#08090A] border-[#F3F3F1]'
                    : 'text-[#A4A6AA] border-white/12 hover:border-white/35 hover:text-[#F3F3F1]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Version jump links */}
      {filtered.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-[#74777C]">
          <span>Jump to:</span>
          {filtered.map((item) => (
            <a
              key={item.id}
              href={`#${item.version}`}
              className="hover:text-[#F3F3F1] transition-colors"
            >
              {item.version}
            </a>
          ))}
        </div>
      )}

      {/* Timeline */}
      <div className="mt-8 divide-y divide-white/10 border-t border-white/10">
        {filtered.length === 0 ? (
          <p className="py-12 text-sm text-[#74777C]">
            No published release notes match your current filter.
          </p>
        ) : (
          filtered.map((entry) => (
            <article
              key={entry.id}
              id={entry.version}
              className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 scroll-mt-28"
            >
              <div className="md:col-span-3 space-y-1.5">
                <p className="font-mono text-sm text-[#F3F3F1] tracking-wider">{entry.version}</p>
                <p className="font-mono text-xs text-[#74777C]">
                  {formatLocaleDate(entry.date, locale)}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A4A6AA] pt-1">
                  {entry.category}
                </p>
              </div>
              <div className="md:col-span-9 space-y-3">
                <h2 className="text-xl font-medium tracking-tight text-[#F3F3F1]">
                  {entry.title}
                </h2>
                <p className="text-sm text-[#A4A6AA] leading-relaxed max-w-3xl">
                  {entry.description}
                </p>
                {entry.relatedPath && (
                  <div className="pt-1">
                    <Link
                      to={entry.relatedPath}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F3F3F1] border-b border-white/25 pb-0.5 hover:border-white/70 transition-colors"
                    >
                      <span>Open related page</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </EcosystemPageShell>
  );
}
