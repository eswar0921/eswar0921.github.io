import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Lock, Search } from 'lucide-react';
import { archiveSeed, type ArchiveEntry } from '../config/ecosystem';
import { loadLocalOverrides } from '../lib/localCmsStore';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';

const KINDS: Array<'All' | ArchiveEntry['kind']> = [
  'All',
  'Idea',
  'Note',
  'Diagram',
  'Discovery',
  'Project Ref',
  'Resource'
];

export default function ArchivePage() {
  const [entries, setEntries] = useState<ArchiveEntry[]>(archiveSeed);
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<'All' | ArchiveEntry['kind']>('All');
  const [visibilityFilter, setVisibilityFilter] = useState<'public' | 'all' | 'private'>('public');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Personal Digital Archive — ESWAR';
    const sync = () => {
      const ov = loadLocalOverrides();
      setEntries(ov.archive && ov.archive.length > 0 ? ov.archive : archiveSeed);
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      const visMatch =
        visibilityFilter === 'all' || item.visibility === visibilityFilter;
      const kindMatch = kind === 'All' || item.kind === kind;
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q));
      return visMatch && kindMatch && textMatch;
    });
  }, [entries, kind, query, visibilityFilter]);

  return (
    <EcosystemPageShell
      kicker="Personal Digital Archive"
      title="Searchable knowledge library."
      description="Ideas, architecture notes, diagrams, discoveries, project references, and technical resources organized with full-text search, tags, and explicit public/private visibility."
      aside={
        <Link
          to="/admin"
          className="inline-flex items-center px-4 py-2 text-xs border border-white/15 text-[#F3F3F1] hover:border-white/40 transition-colors"
        >
          Manage in /admin
        </Link>
      }
    >
      {/* Search & Filters */}
      <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/[0.06]">
        <div className="relative w-full lg:max-w-sm">
          <Search
            size={14}
            strokeWidth={1.5}
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777C]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Full-text search titles, notes, or tags..."
            aria-label="Search digital archive"
            className="w-full bg-[#101113] border border-white/12 pl-9 pr-3 py-2 text-xs text-[#F3F3F1] placeholder:text-[#74777C] focus:border-[#F3F3F1] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`text-xs pb-0.5 cursor-pointer transition-colors ${
                kind === k
                  ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                  : 'text-[#74777C] hover:text-[#A4A6AA]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* Visibility Toggle */}
      <div className="py-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] text-xs">
        <div className="flex items-center gap-4">
          <span className="text-[#74777C]">Visibility:</span>
          {(['public', 'private', 'all'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setVisibilityFilter(mode)}
              className={`capitalize cursor-pointer transition-colors ${
                visibilityFilter === mode
                  ? 'text-[#F3F3F1] underline underline-offset-4'
                  : 'text-[#74777C] hover:text-[#A4A6AA]'
              }`}
            >
              {mode === 'all' ? 'All local records' : mode}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-[#74777C]">
          {filtered.length} {filtered.length === 1 ? 'record' : 'records'}
        </span>
      </div>

      {visibilityFilter !== 'public' && (
        <p className="mt-5 p-3.5 bg-[#101113] border border-white/10 text-xs text-[#A4A6AA]">
          Private records stay strictly inside this browser&rsquo;s localStorage. Public archive
          views exclude private entries by default.
        </p>
      )}

      {filtered.length === 0 ? (
        <p className="py-16 text-sm text-[#74777C]">
          No archive records match your current search or visibility filter.
        </p>
      ) : (
        <div className="divide-y divide-white/10">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
            >
              <div className="lg:col-span-3 space-y-1">
                <p className="font-mono text-xs text-[#A4A6AA]">
                  {item.kind} · {item.category}
                </p>
                <p className="text-[11px] text-[#74777C] inline-flex items-center gap-1.5">
                  {item.visibility === 'private' && <Lock size={11} aria-hidden="true" />}
                  <span>
                    {item.visibility} · {item.state} · {item.updatedAt}
                  </span>
                </p>
              </div>
              <div className="lg:col-span-7">
                <h2 className="text-xl font-medium text-[#F3F3F1]">{item.title}</h2>
                <p className="mt-2 text-sm leading-[1.7] text-[#A4A6AA]">{item.summary}</p>
                <p className="mt-2.5 text-xs leading-[1.7] text-[#74777C]">{item.body}</p>
                <p className="mt-3 text-[11px] font-mono text-[#74777C]">
                  {item.tags.join(' · ')}
                </p>
              </div>
              <div className="lg:col-span-2 lg:text-right">
                {item.referenceUrl && (
                  item.referenceUrl.startsWith('/') ? (
                    <Link
                      to={item.referenceUrl}
                      className="inline-flex items-center gap-1 text-xs text-[#F3F3F1] nav-underline"
                    >
                      <span>Open ref</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={item.referenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#F3F3F1] nav-underline"
                    >
                      <span>Open ref</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </EcosystemPageShell>
  );
}
