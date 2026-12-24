import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Lock } from 'lucide-react';
import { opportunitiesSeed, type OpportunityEntry } from '../config/ecosystem';
import { loadLocalOverrides } from '../lib/localCmsStore';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';

export default function OpportunitiesPage() {
  const [entries, setEntries] = useState<OpportunityEntry[]>(opportunitiesSeed);
  const [tab, setTab] = useState<'global' | 'radar'>('global');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Opportunities & Radar — ESWAR';
    const sync = () => {
      const ov = loadLocalOverrides();
      setEntries(
        ov.opportunities && ov.opportunities.length > 0
          ? ov.opportunities
          : opportunitiesSeed
      );
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const visible = useMemo(
    () =>
      entries.filter((e) => {
        if (tab === 'global') return e.scope === 'global' && e.visibility === 'public';
        return e.scope === 'radar';
      }),
    [entries, tab]
  );

  return (
    <EcosystemPageShell
      kicker="Global Opportunities & Radar"
      title={tab === 'global' ? 'Global opportunities.' : "Eswar's opportunity radar."}
      description={
        tab === 'global'
          ? 'Hackathons, conferences, developer communities, startup events, research collaborations, and international technology opportunities with verified participation status.'
          : 'Private deadline and application tracker for roles, hackathons, startup competitions, collaborations, and research leads. Stored locally in this browser.'
      }
      aside={
        <Link
          to="/admin"
          className="inline-flex items-center px-4 py-2 text-xs border border-white/15 text-[#F3F3F1] hover:border-white/40 transition-colors"
        >
          Manage tracker
        </Link>
      }
    >
      {/* Unified Two-View Switch (no duplicate pages) */}
      <div className="py-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-6 text-xs">
          <button
            type="button"
            onClick={() => setTab('global')}
            className={`pb-1 cursor-pointer transition-colors ${
              tab === 'global'
                ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                : 'text-[#74777C] hover:text-[#A4A6AA]'
            }`}
          >
            Public Global Opportunities
          </button>
          <button
            type="button"
            onClick={() => setTab('radar')}
            className={`inline-flex items-center gap-1.5 pb-1 cursor-pointer transition-colors ${
              tab === 'radar'
                ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                : 'text-[#74777C] hover:text-[#A4A6AA]'
            }`}
          >
            <Lock size={11} aria-hidden="true" />
            <span>Private Opportunity Radar</span>
          </button>
        </div>
        <span className="font-mono text-[11px] text-[#74777C]">
          {visible.length} tracked
        </span>
      </div>

      {tab === 'radar' && (
        <p className="mt-5 p-3.5 bg-[#101113] border border-white/10 text-xs text-[#A4A6AA]">
          Private Radar entries default to <code className="font-mono text-[#F3F3F1]">private</code>{' '}
          visibility inside browser <code className="font-mono text-[#F3F3F1]">localStorage</code> and
          are excluded from public opportunity views.
        </p>
      )}

      {visible.length === 0 ? (
        <p className="py-16 text-sm text-[#74777C]">
          No opportunities recorded in this view yet. Add entries anytime via /admin.
        </p>
      ) : (
        <div className="divide-y divide-white/10">
          {visible.map((item) => (
            <article
              key={item.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-baseline"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-[#F3F3F1]">{item.status}</p>
                <p className="mt-1 text-xs text-[#74777C]">
                  {item.category} · {item.location}
                </p>
              </div>
              <div className="lg:col-span-6">
                <h2 className="text-xl font-medium text-[#F3F3F1]">{item.title}</h2>
                <p className="mt-1 text-xs text-[#A4A6AA]">{item.organizer}</p>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#A4A6AA]">{item.notes}</p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <p className="font-mono text-xs text-[#74777C]">{item.deadlineLabel}</p>
                {item.link && (
                  item.link.startsWith('/') ? (
                    <Link
                      to={item.link}
                      className="mt-2 inline-flex items-center gap-1 text-xs text-[#F3F3F1] nav-underline"
                    >
                      <span>View details</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs text-[#F3F3F1] nav-underline"
                    >
                      <span>Open link</span>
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
