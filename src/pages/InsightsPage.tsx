import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../config/projects';
import { hackathons } from '../config/hackathons';
import { researchItems } from '../config/research';
import { journalArticles } from '../config/journal';
import { roadmapItems } from '../config/roadmap';
import { achievements } from '../config/achievements';
import { skillCategories } from '../config/skills';
import {
  adrSeed,
  archiveSeed,
  buildUpdatesSeed,
  librarySeed,
  opportunitiesSeed,
  pipelineSeed
} from '../config/ecosystem';
import { loadLocalOverrides } from '../lib/localCmsStore';
import { subscribeWebVitals, type WebVitalsSnapshot } from '../lib/webVitals';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';

interface HealthPayload {
  ok: boolean;
  timestamp?: string;
  uptimeSeconds?: number;
  environment?: string;
  askEswarConfigured?: boolean;
  contactRelayConfigured?: boolean;
}

export default function InsightsPage() {
  const [tick, setTick] = useState(0);
  const [vitals, setVitals] = useState<WebVitalsSnapshot>({
    lcpMs: null,
    inpMs: null,
    cls: null,
    supported: { lcp: false, inp: false, cls: false },
    updatedAt: null
  });
  const [health, setHealth] = useState<HealthPayload | null>(null);
  const [healthError, setHealthError] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeWebVitals(setVitals);
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Health check failed'))))
      .then((data: HealthPayload) => setHealth(data))
      .catch(() => setHealthError(true));
    return unsubscribe;
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Personal Intelligence Dashboard — ESWAR';
    const sync = () => setTick((t) => t + 1);
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const stats = useMemo(() => {
    void tick;
    const ov = loadLocalOverrides();
    const activeRoadmap = ov.roadmap ?? roadmapItems;
    const activeResearch = ov.research ?? researchItems;
    const activeArchive = ov.archive ?? archiveSeed;
    const activeOpps = ov.opportunities ?? opportunitiesSeed;
    const activeAdrs = ov.adrs ?? adrSeed;
    const activeLib = ov.library ?? librarySeed;
    const activePipeline = ov.pipeline ?? pipelineSeed;
    const activeUpdates = ov.buildUpdates ?? buildUpdatesSeed;
    const totalSkills = skillCategories.reduce((sum, c) => sum + c.skills.length, 0);

    return [
      { label: 'Flagship Projects', value: projects.length, detail: 'Active architectures & studies', to: '/#projects' },
      { label: 'Engineering ADRs', value: activeAdrs.filter((r) => r.visibility === 'public').length, detail: 'Documented tradeoffs', to: '/decisions' },
      { label: 'Hackathon Records', value: hackathons.length, detail: 'Verified entries & prep', to: '/#hackathons' },
      { label: 'Research Inquiries', value: activeResearch.length, detail: 'Zero fabricated DOIs', to: '/#research' },
      { label: 'Published Journal Notes', value: journalArticles.length + ov.journalDrafts.length, detail: `${ov.journalDrafts.length} local drafts`, to: '/journal' },
      { label: 'Archive Records', value: activeArchive.filter((a) => a.visibility === 'public').length, detail: `${activeArchive.filter((a) => a.visibility === 'private').length} private local`, to: '/archive' },
      { label: 'Opportunities Tracked', value: activeOpps.length, detail: `${activeOpps.filter((o) => o.scope === 'radar').length} private radar`, to: '/opportunities' },
      { label: 'Learning Resources', value: activeLib.length, detail: 'Books, docs, courses & papers', to: '/library' },
      { label: 'Ideas in Pipeline', value: activePipeline.length, detail: 'Concept to prototype tracking', to: '/pipeline' },
      { label: 'Active Roadmap Items', value: activeRoadmap.length, detail: 'Manual honest statuses', to: '/#roadmap' },
      { label: 'Build in Public Logs', value: activeUpdates.filter((u) => u.state === 'published').length, detail: 'Verified updates', to: '/updates' },
      { label: 'Skills Indexed', value: totalSkills, detail: `${skillCategories.length} engineering domains`, to: '/recruiter' }
    ];
  }, [tick]);

  const byVerification = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of projects) {
      map.set(p.verificationStatus, (map.get(p.verificationStatus) || 0) + 1);
    }
    return Array.from(map.entries());
  }, []);

  return (
    <EcosystemPageShell
      kicker="Personal Intelligence Dashboard"
      title="Real ecosystem snapshot."
      description="Calm typographic summary computed directly from live portfolio records and your local browser workspace — zero fake visitor counters, zero inflated percentages, zero decorative charts."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 mt-10">
        {stats.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="bg-[#0C0D0F] p-6 hover:bg-[#141518] transition-colors flex flex-col justify-between min-h-[140px]"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs text-[#A4A6AA]">{item.label}</p>
              <ArrowUpRight size={13} strokeWidth={1.5} className="text-[#74777C]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-3xl font-medium tabular-nums tracking-[-0.03em] text-[#F3F3F1]">
                {item.value}
              </p>
              <p className="mt-1 text-[11px] font-mono text-[#74777C]">{item.detail}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Breakdown by real verification status & milestones */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-white/10 pt-10">
        <div>
          <p className="text-xs font-mono text-[#74777C] mb-5">
            Flagship Projects by Verification Status
          </p>
          <div className="divide-y divide-white/[0.08]">
            {byVerification.map(([status, count]) => (
              <div key={status} className="py-3 flex items-center justify-between text-sm">
                <span className="text-[#A4A6AA]">{status}</span>
                <span className="font-mono text-[#F3F3F1] tabular-nums">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-mono text-[#74777C] mb-5">
            Milestones Ledger Summary
          </p>
          <div className="divide-y divide-white/[0.08]">
            {achievements.map((a) => (
              <div key={a.index} className="py-3 flex items-center justify-between gap-4 text-sm">
                <span className="text-[#F3F3F1] truncate">{a.title}</span>
                <span className="font-mono text-xs text-[#74777C] shrink-0">{a.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Core Web Vitals & Production Health */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-white/10 pt-10">
        <div>
          <p className="text-xs font-mono text-[#74777C] mb-5">
            Live Browser Core Web Vitals (Current Session)
          </p>
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            <div className="py-3.5 flex items-center justify-between text-sm">
              <span className="text-[#A4A6AA]">Largest Contentful Paint (LCP)</span>
              <span className="font-mono text-[#F3F3F1] tabular-nums">
                {vitals.lcpMs !== null
                  ? `${vitals.lcpMs} ms`
                  : vitals.supported.lcp
                    ? 'Awaiting measurement'
                    : 'Unsupported'}
              </span>
            </div>
            <div className="py-3.5 flex items-center justify-between text-sm">
              <span className="text-[#A4A6AA]">Interaction to Next Paint (INP)</span>
              <span className="font-mono text-[#F3F3F1] tabular-nums">
                {vitals.inpMs !== null
                  ? `${vitals.inpMs} ms`
                  : vitals.supported.inp
                    ? 'Interact to measure'
                    : 'Unsupported'}
              </span>
            </div>
            <div className="py-3.5 flex items-center justify-between text-sm">
              <span className="text-[#A4A6AA]">Cumulative Layout Shift (CLS)</span>
              <span className="font-mono text-[#F3F3F1] tabular-nums">
                {vitals.cls !== null
                  ? vitals.cls.toFixed(4)
                  : vitals.supported.cls
                    ? 'Awaiting measurement'
                    : 'Unsupported'}
              </span>
            </div>
          </div>
          <p className="mt-3 text-[11px] font-mono text-[#74777C]">
            Observed natively via PerformanceObserver — never stored remotely.
          </p>
        </div>

        <div>
          <p className="text-xs font-mono text-[#74777C] mb-5">
            Production Health Checklist
          </p>
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            <div className="py-3.5 flex items-center justify-between text-sm">
              <span className="text-[#A4A6AA]">Server API (/api/health)</span>
              <span className="font-mono text-xs text-[#F3F3F1]">
                {health?.ok ? `OK · ${health.uptimeSeconds ?? 0}s uptime` : healthError ? 'Offline / Static' : 'Checking...'}
              </span>
            </div>
            <div className="py-3.5 flex items-center justify-between text-sm">
              <span className="text-[#A4A6AA]">ASK ESWAR server key</span>
              <span className="font-mono text-xs text-[#F3F3F1]">
                {health ? (health.askEswarConfigured ? 'Configured' : 'Not set') : '—'}
              </span>
            </div>
            <div className="py-3.5 flex items-center justify-between text-sm">
              <span className="text-[#A4A6AA]">Contact mail relay</span>
              <span className="font-mono text-xs text-[#F3F3F1]">
                {health ? (health.contactRelayConfigured ? 'Configured' : 'mailto fallback') : '—'}
              </span>
            </div>
            <div className="py-3.5 flex items-center justify-between text-sm">
              <span className="text-[#A4A6AA]">Changelog RSS feed</span>
              <a
                href="/changelog.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#F3F3F1] border-b border-white/25 hover:border-white/70"
              >
                /changelog.xml
              </a>
            </div>
          </div>
          <p className="mt-3 text-[11px] font-mono text-[#74777C]">
            Runtime ErrorBoundary, lazy routes, and Web Crypto vault isolation active.
          </p>
        </div>
      </div>
    </EcosystemPageShell>
  );
}
