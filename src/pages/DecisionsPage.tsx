import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { adrSeed, type EngineeringDecisionRecord } from '../config/ecosystem';
import { loadLocalOverrides } from '../lib/localCmsStore';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';

export default function DecisionsPage() {
  const [records, setRecords] = useState<EngineeringDecisionRecord[]>(adrSeed);
  const [projectFilter, setProjectFilter] = useState<string>('All');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Engineering Decision Records — ESWAR';
    const sync = () => {
      const ov = loadLocalOverrides();
      const source = ov.adrs && ov.adrs.length > 0 ? ov.adrs : adrSeed;
      setRecords(source.filter((r) => r.visibility === 'public'));
    };
    sync();
    window.addEventListener('eswar-local-studio-updated', sync);
    return () => window.removeEventListener('eswar-local-studio-updated', sync);
  }, []);

  const projects = ['All', ...Array.from(new Set(records.map((r) => r.projectName)))];
  const filtered =
    projectFilter === 'All'
      ? records
      : records.filter((r) => r.projectName === projectFilter);

  return (
    <EcosystemPageShell
      kicker="Engineering Decision Records"
      title="Architecture choices & tradeoffs."
      description="Concise technical decision records documenting why specific databases, protocols, parsers, and workflows were chosen — including honest constraints and lessons learned."
    >
      <div className="py-5 flex flex-wrap gap-x-5 gap-y-2 border-b border-white/[0.06]">
        {projects.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setProjectFilter(p)}
            className={`text-xs pb-0.5 cursor-pointer transition-colors ${
              projectFilter === p
                ? 'text-[#F3F3F1] border-b border-[#F3F3F1]'
                : 'text-[#74777C] hover:text-[#A4A6AA]'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="divide-y divide-white/10">
        {filtered.map((adr) => (
          <article key={adr.id} className="py-10 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#74777C]">
                  {adr.code} · {adr.projectName} · {adr.status}
                </p>
                <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#F3F3F1]">
                  {adr.title}
                </h2>
              </div>
              <Link
                to={`/projects/${adr.projectSlug}`}
                className="inline-flex items-center gap-1 text-xs text-[#F3F3F1] nav-underline"
              >
                <span>Open {adr.projectName}</span>
                <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm leading-[1.7]">
              <div>
                <p className="text-[11px] font-mono text-[#74777C] mb-1.5">Context</p>
                <p className="text-[#A4A6AA] text-xs leading-[1.7]">{adr.context}</p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#74777C] mb-1.5">Decision</p>
                <p className="text-[#F3F3F1]/90 text-xs leading-[1.7]">{adr.decision}</p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#74777C] mb-1.5">Tradeoffs</p>
                <p className="text-[#A4A6AA] text-xs leading-[1.7]">{adr.tradeoffs}</p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#74777C] mb-1.5">Performance &amp; Lesson</p>
                <p className="text-[#A4A6AA] text-xs leading-[1.7]">{adr.performanceNote}</p>
                <p className="mt-2 text-[#74777C] text-xs">{adr.lessonLearned}</p>
              </div>
            </div>

            {/* Minimal Flow Diagram Strip */}
            <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#A4A6AA]">
              {adr.flowSteps.map((step, idx) => (
                <span key={step} className="inline-flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-[#101113] border border-white/10 text-[#F3F3F1]">
                    {step}
                  </span>
                  {idx < adr.flowSteps.length - 1 && (
                    <ArrowRight size={11} className="text-[#74777C]" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </EcosystemPageShell>
  );
}
